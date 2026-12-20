import 'server-only';
import { cache } from 'react';
import { redirect } from 'next/navigation';
import { sessionClient } from './supabase/server';

/** Signed-in, active staff member, or null. Verified with Supabase on every request. */
export const getAdmin = cache(async () => {
  const supabase = await sessionClient();
  if (!supabase) return null;
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;
  const { data } = await supabase.from('admin_users').select('user_id, full_name').eq('user_id', user.id).eq('active', true).maybeSingle();
  return data ? { id: data.user_id, name: data.full_name, email: user.email, supabase } : null;
});

/** Call this first in every admin page, action and route. */
export async function requireAdmin() {
  return (await getAdmin()) || redirect('/admin/login');
}

export async function must(query) {
  const { data, error } = await query;
  if (error) throw new Error(`Dashboard query failed (${error.code || 'unknown'})`);
  return data;
}
