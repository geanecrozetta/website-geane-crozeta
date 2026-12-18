/** Optional receiver adapter. Run behind a same-origin HTTPS reverse proxy, never directly on the public internet. */
import { createServer } from 'node:http';
import { createContactHandler } from './contact-handler.mjs';

const handler = createContactHandler(process.env, { localDevelopment: true });
const publicOrigin = process.env.CONTACT_ALLOWED_ORIGIN || 'https://unconfigured.invalid';
const port = Number(process.env.CONTACT_PORT || 8787);
if (!Number.isInteger(port) || port < 1024 || port > 65535) throw new Error('CONTACT_PORT must be an integer between 1024 and 65535.');

const server = createServer(async (incoming, outgoing) => {
  if (incoming.url !== '/api/contact') {
    outgoing.writeHead(404, { 'Cache-Control': 'no-store' }); outgoing.end(); return;
  }
  try {
    const method = incoming.method || 'GET';
    const headers = new Headers();
    for (const [name, value] of Object.entries(incoming.headers)) if (value !== undefined) headers.set(name, Array.isArray(value) ? value.join(', ') : value);
    const chunks = [];
    for await (const chunk of incoming) chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
    const body = Buffer.concat(chunks).toString('utf8');
    const request = new Request(new URL('/api/contact', publicOrigin), {
      method,
      headers,
      ...(!['GET', 'HEAD'].includes(method) ? { body } : {}),
    });
    // Do not trust user-supplied X-Forwarded-For. Configure edge rate limiting at the trusted proxy as well.
    const result = await handler(request, { clientAddress: incoming.socket.remoteAddress });
    outgoing.writeHead(result.status, Object.fromEntries(result.headers.entries()));
    outgoing.end(Buffer.from(await result.arrayBuffer()));
  } catch {
    outgoing.writeHead(500, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
    outgoing.end('{"ok":false,"code":"temporarily_unavailable"}');
  }
});
server.requestTimeout = 20000;
server.headersTimeout = 10000;
server.maxHeadersCount = 40;
server.listen(port, '127.0.0.1');
