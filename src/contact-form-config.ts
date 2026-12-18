export function resolveContactEndpoint(value: string, origin?: string): string | null {
  const input = value.trim();
  if (!input) return null;
  // Requests must never put form answers in query strings or navigate the page.
  if (input.startsWith('/') && !input.startsWith('//') && !/[?#\\\s]/.test(input)) return input;
  try {
    const url = new URL(input);
    if (url.protocol !== 'https:' || url.username || url.password || url.search || url.hash) return null;
    if (origin && new URL(origin).protocol === 'https:' && url.origin === origin) return url.pathname;
    return url.href;
  } catch { return null; }
}

/** Set only after deploying an approved receiver; an empty value never simulates delivery. */
export const contactFormConfig = {
  endpoint: resolveContactEndpoint(import.meta.env.VITE_CONTACT_FORM_ENDPOINT ?? '/api/contact'),
  timeoutMs: 20000,
};
