// Chooses a client address only from headers the hosting platform overwrites.
// User-supplied X-Forwarded-For is ignored in production unless TRUST_PROXY=true.

const IPV4 = /^(?:\d{1,3}\.){3}\d{1,3}$/;
const IPV6 = /^[0-9a-f:]+$/i;

const first = (value) => String(value || '').split(',')[0].trim();

export function validIp(value) {
  const ip = String(value || '').trim();
  if (!ip || ip.length > 45) return null;
  if (IPV4.test(ip)) return ip.split('.').every((n) => Number(n) <= 255) ? ip : null;
  if (ip.includes(':') && IPV6.test(ip)) return ip;
  return null;
}

/**
 * @param {(name: string) => string | null} getHeader
 * @param {NodeJS.ProcessEnv} [env]
 * @returns {string | null}
 */
export function trustedClientIp(getHeader, env = process.env) {
  const read = (name) => validIp(first(getHeader(name)));

  if (env.VERCEL) {
    return read('x-vercel-forwarded-for') || read('x-real-ip') || read('x-forwarded-for');
  }

  if (env.TRUST_PROXY === 'true') {
    return read('cf-connecting-ip') || read('x-real-ip') || read('x-forwarded-for');
  }

  if (env.NODE_ENV !== 'production') {
    return read('x-real-ip') || read('x-forwarded-for') || '127.0.0.1';
  }

  // Production host is unknown: do not trust forwarded headers the visitor can set.
  return null;
}
