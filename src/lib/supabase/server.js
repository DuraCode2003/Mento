import 'server-only';
import { createClient } from '@supabase/supabase-js';
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { cookieOptions, env } from './config';

/** Full-access client for the website server. Never import this from a client component. */
export function serviceClient() {
  if (!env.url || !env.secretKey) return null;
  return createClient(env.url, env.secretKey, { auth: { persistSession: false, autoRefreshToken: false } });
}

/** Acts as the signed-in staff member, so row level security applies. */
export async function sessionClient() {
  if (!env.url || !env.publishableKey) return null;
  const store = await cookies();
  return createServerClient(env.url, env.publishableKey, {
    cookieOptions,
    cookies: {
      getAll: () => store.getAll(),
      setAll: (list) => {
        try {
          list.forEach(({ name, value, options }) => store.set(name, value, options));
        } catch {
          // Server components cannot write cookies. src/proxy.js refreshes the session instead.
        }
      },
    },
  });
}
