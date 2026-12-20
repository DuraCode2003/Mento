import 'server-only';
import { createHmac } from 'node:crypto';
import { headers } from 'next/headers';
import { trustedClientIp } from './client-ip';
import { env } from './supabase/config';

const hash = (value) => createHmac('sha256', env.secretKey).update(value).digest('hex').slice(0, 32);

/** A keyed hash of the visitor's IP address. The address itself is never stored.
 *  If no trusted address is available, unidentified traffic shares one bucket so
 *  rate limiting still applies. */
export async function requestBucket(scope) {
  const h = await headers();
  const ip = trustedClientIp((name) => h.get(name));
  return `${scope}:${hash(ip || 'unidentified')}`;
}
