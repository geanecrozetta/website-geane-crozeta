import test from 'node:test';
import assert from 'node:assert/strict';
import { createContactHandler } from './contact-handler.mjs';

const origin = 'https://site.example';
const webhook = 'https://receiver.example/contact';
const now = Date.parse('2026-12-14T15:00:00.000Z');
const env = { CONTACT_ALLOWED_ORIGIN: origin, FORM_WEBHOOK_URL: webhook };
const fixture = (changes = {}) => ({
  nomeCompleto: 'TESTE Pessoa', idade: 30, cidade: 'Lauro Müller', estado: 'SC',
  telefoneWhatsapp: '(48) 99615-4359', paraQuem: 'Para mim',
  modalidade: 'Online', tratamento: ['Ansiedade'], website: '',
  ...changes,
});
const request = (data = fixture(), changes = {}) => new Request(`${origin}/api/contact`, {
  method: 'POST', headers: { Origin: origin, 'Content-Type': 'application/json' },
  body: JSON.stringify(data), ...changes,
});
const ack = () => new Response(JSON.stringify({ ok: true, received: true }), { status: 200, headers: { 'Content-Type': 'application/json' } });
const handler = (fetchDelivery = async () => ack(), overrides = {}) => createContactHandler({ ...env, ...overrides }, { now: () => now, fetchDelivery });

test('unconfigured receiver returns 503', async () => {
  const endpoint = handler(async () => ack(), { FORM_WEBHOOK_URL: '' });
  assert.equal((await endpoint(request())).status, 503);
});

test('foreign origins are rejected', async () => {
  const response = await handler()(request(undefined, { headers: { Origin: 'https://other.example', 'Content-Type': 'application/json' } }));
  assert.equal(response.status, 403);
});

test('only POST is accepted and preflight is allowed', async () => {
  const endpoint = handler();
  assert.equal((await endpoint(new Request(`${origin}/api/contact`, { headers: { Origin: origin } }))).status, 405);
  const preflight = await endpoint(new Request(`${origin}/api/contact`, { method: 'OPTIONS', headers: { Origin: origin } }));
  assert.equal(preflight.status, 204);
  assert.equal(preflight.headers.get('Access-Control-Allow-Origin'), origin);
});

test('honeypot submissions are rejected', async () => {
  let calls = 0;
  const endpoint = handler(async () => { calls++; return ack(); });
  assert.equal((await endpoint(request(fixture({ website: 'bot.example' })))).status, 400);
  assert.equal(calls, 0);
});

test('server revalidates required fields', async () => {
  const endpoint = handler();
  const response = await endpoint(request(fixture({ idade: 1.2 })));
  assert.equal(response.status, 422);
  assert.deepEqual((await response.json()).errors, ['age']);
});

test('receiver 200 without an acceptance marker is not success', async () => {
  const response = await handler(async () => new Response('unknown', { status: 200 }))(request());
  assert.equal(response.status, 502);
});

test('successful forward sends text/plain JSON and returns receipt', async () => {
  let captured;
  const endpoint = handler(async (url, options) => { captured = { url, options }; return ack(); });
  const data = fixture();
  const response = await endpoint(request(data), { clientAddress: '127.0.0.1' });
  assert.equal(response.status, 200);
  assert.equal(captured.url, webhook);
  assert.equal(captured.options.headers['Content-Type'], 'text/plain;charset=utf-8');
  const sent = JSON.parse(captured.options.body);
  assert.deepEqual(Object.keys(sent), ['nomeCompleto', 'idade', 'cidade', 'estado', 'telefoneWhatsapp', 'paraQuem', 'modalidade', 'tratamento', 'website']);
  assert.equal(sent.nomeCompleto, data.nomeCompleto);
  assert.deepEqual(sent.tratamento, ['Ansiedade']);
});

test('an unchanged request id reuses a receipt without delivering twice', async () => {
  let calls = 0;
  const endpoint = handler(async () => { calls++; return ack(); });
  const data = fixture();
  assert.equal((await endpoint(request(data))).status, 200);
  assert.equal((await endpoint(request(data))).status, 200);
  assert.equal(calls, 1);
});

test('in-flight duplicates share the same delivery promise', async () => {
  let calls = 0;
  let release;
  const gate = new Promise(resolve => { release = resolve; });
  const endpoint = handler(async () => { calls++; await gate; return ack(); });
  const data = fixture();
  const first = endpoint(request(data));
  const second = endpoint(request(data));
  release();
  assert.deepEqual((await Promise.all([first, second])).map(response => response.status), [200, 200]);
  assert.equal(calls, 1);
});

test('rate limit rejects a sixth attempt', async () => {
  const endpoint = handler();
  for (let i = 0; i < 5; i++) assert.equal((await endpoint(request(), { clientAddress: '192.0.2.1' })).status, 200);
  assert.equal((await endpoint(request(), { clientAddress: '192.0.2.1' })).status, 429);
});
