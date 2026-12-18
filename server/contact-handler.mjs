import { createHash, createHmac, randomBytes, randomUUID } from 'node:crypto';
import { validateContactForm } from '../src/contact-form-schema.ts';

const BODY_LIMIT = 24000;
const RECEIPT_PATTERN = /^[A-Za-z0-9_-]{8,100}$/;
const REQUEST_ID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function httpsUrl(input, { originOnly = false, localDevelopment = false } = {}) {
  try {
    const url = new URL(input);
    const local = localDevelopment && url.protocol === 'http:' && ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
    if ((url.protocol !== 'https:' && !local) || url.username || url.password || url.search || url.hash) return null;
    if (originOnly && url.pathname !== '/') return null;
    return originOnly ? url.origin : url.href;
  } catch { return null; }
}

async function limitedJson(request, limit = BODY_LIMIT) {
  if (Number(request.headers.get('content-length')) > limit) throw new Error('body-too-large');
  if (!request.body) throw new Error('invalid-json');
  const reader = request.body.getReader();
  const chunks = [];
  let length = 0;
  try {
    for (;;) {
      const chunk = await reader.read();
      if (chunk.done) break;
      length += chunk.value.byteLength;
      if (length > limit) { await reader.cancel(); throw new Error('body-too-large'); }
      chunks.push(chunk.value);
    }
  } finally { reader.releaseLock(); }
  const body = new Uint8Array(length);
  let offset = 0;
  for (const chunk of chunks) { body.set(chunk, offset); offset += chunk.byteLength; }
  return JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(body));
}

/**
 * Web-standard handler for a single Node 24 process, behind an HTTPS reverse proxy.
 * The configured receiver must durably accept a request before returning a receipt.
 * No answers, raw IP addresses, tokens or request bodies are written to disk/logs.
 */
export function createContactHandler(environment = process.env, options = {}) {
  const now = options.now ?? Date.now;
  const fetchDelivery = options.fetchDelivery ?? fetch;
  const allowedOrigin = httpsUrl(environment.CONTACT_ALLOWED_ORIGIN, { originOnly: true, localDevelopment: options.localDevelopment === true });
  const deliveryUrl = httpsUrl(environment.FORM_WEBHOOK_URL);
  const ready = Boolean(allowedOrigin && deliveryUrl);
  const ipSalt = randomBytes(32);
  const attempts = new Map();
  const submissions = new Map();

  function response(status, body, origin) {
    const headers = new Headers({
      'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store, max-age=0',
      'Pragma': 'no-cache', 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer',
      'Vary': 'Origin',
    });
    if (origin && origin === allowedOrigin) headers.set('Access-Control-Allow-Origin', origin);
    return new Response(body === null ? null : JSON.stringify(body), { status, headers });
  }

  function tooManyAttempts(address, time) {
    const key = createHmac('sha256', ipSalt).update(address || 'unknown-client').digest('hex');
    for (const [entryKey, entry] of attempts) if (entry.until <= time) attempts.delete(entryKey);
    let entry = attempts.get(key);
    if (!entry) {
      if (attempts.size >= 10000) return true;
      entry = { count: 0, until: time + 10 * 60 * 1000 };
      attempts.set(key, entry);
    }
    entry.count += 1;
    return entry.count > 5;
  }

  return async function handleContact(request, context = {}) {
    const origin = request.headers.get('origin');
    if (!ready) return response(503, { ok: false, code: 'contact_not_configured' }, origin);
    if (origin !== allowedOrigin) return response(403, { ok: false, code: 'origin_not_allowed' });
    if (request.method === 'OPTIONS') {
      const result = response(204, null, origin);
      result.headers.set('Access-Control-Allow-Methods', 'POST, OPTIONS');
      result.headers.set('Access-Control-Allow-Headers', 'Content-Type');
      result.headers.set('Access-Control-Max-Age', '600');
      return result;
    }
    if (request.method !== 'POST') {
      const result = response(405, { ok: false, code: 'method_not_allowed' }, origin);
      result.headers.set('Allow', 'POST, OPTIONS');
      return result;
    }
    const requestUrl = new URL(request.url);
    if (requestUrl.search || requestUrl.hash || requestUrl.origin !== allowedOrigin && !httpsUrl(request.url)) return response(400, { ok: false, code: 'invalid_request_url' }, origin);
    if (!/^application\/json(?:\s*;|$)/i.test(request.headers.get('content-type') ?? '')) return response(415, { ok: false, code: 'json_required' }, origin);
    const time = now();
    if (tooManyAttempts(context.clientAddress, time)) {
      const result = response(429, { ok: false, code: 'too_many_attempts' }, origin);
      result.headers.set('Retry-After', '600');
      return result;
    }
    let raw;
    try { raw = await limitedJson(request); }
    catch (error) { return response(error.message === 'body-too-large' ? 413 : 400, { ok: false, code: 'invalid_request' }, origin); }
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return response(400, { ok: false, code: 'invalid_request' }, origin);
    if (typeof raw.website !== 'string' || raw.website.length !== 0) return response(400, { ok: false, code: 'submission_rejected' }, origin);
    const treatment = Array.isArray(raw.tratamento) ? raw.tratamento.map(item => {
      if (typeof item !== 'string') return item;
      const outro = item.match(/^Outro:\s*(.*)$/);
      return outro ? 'Outro' : item;
    }) : [];
    const outroItem = Array.isArray(raw.tratamento) ? raw.tratamento.find(item => typeof item === 'string' && item.startsWith('Outro:')) : undefined;
    const mapped = {
      name: raw.nomeCompleto,
      age: String(raw.idade ?? ''),
      city: raw.cidade,
      state: raw.estado,
      phone: raw.telefoneWhatsapp,
      recipient: raw.paraQuem,
      attendance: raw.modalidade,
      treatment,
      treatmentOther: typeof outroItem === 'string' ? outroItem.replace(/^Outro:\s*/, '') : '',
      consent: true,
      website: raw.website,
    };
    const { data, errors } = validateContactForm(mapped);
    if (!data) return response(422, { ok: false, code: 'invalid_fields', errors: Object.keys(errors) }, origin);

    for (const [key, entry] of submissions) if (entry.until <= time) submissions.delete(key);
    const digest = createHash('sha256').update(JSON.stringify(data)).digest('hex');
    const submissionKey = digest;
    const previous = submissions.get(submissionKey);
    if (previous) {
      const result = await previous.result;
      return response(result.status, result.body, origin);
    }
    if (submissions.size >= 1000) return response(503, { ok: false, code: 'temporarily_unavailable' }, origin);

    const deliver = async () => {
      try {
        const webhookPayload = {
          nomeCompleto: data.nomeCompleto,
          idade: data.idade,
          cidade: data.cidade,
          estado: data.estado,
          telefoneWhatsapp: data.telefoneWhatsapp,
          paraQuem: data.paraQuem,
          modalidade: data.modalidade,
          tratamento: data.tratamento,
          website: data.website,
        };
        const upstream = await fetchDelivery(deliveryUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8', 'Accept': 'application/json,text/plain' },
          body: JSON.stringify(webhookPayload),
          signal: AbortSignal.timeout(12000),
          redirect: 'follow',
          cache: 'no-store',
        });
        if (!upstream.ok) throw new Error('delivery-not-confirmed');
        const acknowledgement = await upstream.text();
        let accepted = false;
        try {
          const json = JSON.parse(acknowledgement);
          accepted = json?.ok === true || json?.received === true || json?.success === true || ['success', 'ok', 'received', 'gravado'].includes(String(json?.status).toLowerCase());
        } catch {
          accepted = /^(?:ok|success|recebido|received|gravado)$/i.test(acknowledgement.trim());
        }
        if (!accepted) throw new Error('delivery-not-confirmed');
        return { status: 200, body: { ok: true, received: true, receiptId: randomUUID() } };
      } catch {
        return { status: 502, body: { ok: false, code: 'delivery_not_confirmed' } };
      }
    };
    const promise = deliver();
    const entry = { digest, result: promise, until: time + 15 * 60 * 1000 };
    submissions.set(submissionKey, entry);
    const result = await promise;
    if (result.status !== 200 && submissions.get(submissionKey) === entry) submissions.delete(submissionKey);
    return response(result.status, result.body, origin);
  };
}
