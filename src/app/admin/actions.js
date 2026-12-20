'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { requireAdmin } from '@/lib/admin';
import { STATUSES, dayStart } from '@/lib/lead-format';
import { requestBucket } from '@/lib/request-bucket';
import { serviceClient, sessionClient } from '@/lib/supabase/server';

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function signIn(_previous, formData) {
  const email = String(formData.get('email') || '').trim().slice(0, 254);
  const password = String(formData.get('password') || '').slice(0, 200);
  const supabase = await sessionClient();
  const service = serviceClient();
  if (!supabase || !service) return { error: 'Sign-in is not set up yet. See docs/setup.md.', email };

  const bucket = await requestBucket('login');
  const { data: allowed, error: limitError } = await service.rpc('hit_rate_limit', { p_bucket: bucket, p_limit: 10, p_window_seconds: 900 });
  if (limitError) return { error: 'Sign-in is unavailable right now. Please try again soon.', email };
  if (!allowed) return { error: 'Too many attempts. Please wait 15 minutes and try again.', email };

  // The same message is used for every failure, so it does not reveal which emails exist.
  const refused = { error: 'Those details did not match an authorised account.', email };
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error || !data.user) return refused;
  const { data: staff } = await supabase.from('admin_users').select('user_id').eq('user_id', data.user.id).eq('active', true).maybeSingle();
  if (!staff) {
    await supabase.auth.signOut();
    return refused;
  }
  redirect('/admin');
}

export async function signOut() {
  const supabase = await sessionClient();
  await supabase?.auth.signOut();
  redirect('/admin/login');
}

export async function updateLead(_previous, formData) {
  const { supabase } = await requireAdmin();
  const id = String(formData.get('id'));
  const status = String(formData.get('status'));
  const assigned = String(formData.get('assigned_to') || '');
  const followUp = String(formData.get('follow_up') || '');
  if (!UUID.test(id) || !STATUSES.includes(status) || (assigned && !UUID.test(assigned)) || (followUp && !dayStart(followUp)))
    return { error: 'Please check the values and try again.' };
  const { data, error } = await supabase.from('leads')
    .update({ status, assigned_to: assigned || null, follow_up_at: dayStart(followUp) })
    .eq('id', id).select('id');
  if (error || !data?.length) return { error: 'The changes were not saved. Please try again.' };
  revalidatePath('/admin', 'layout');
  return { saved: Date.now() };
}

export async function addNote(_previous, formData) {
  const { supabase } = await requireAdmin();
  const id = String(formData.get('id'));
  const note = String(formData.get('note') || '').trim();
  if (!UUID.test(id)) return { error: 'This lead could not be found.' };
  if (!note || note.length > 4000) return { error: 'Please write a note of up to 4,000 characters.', note };
  const { error } = await supabase.from('lead_notes').insert({ lead_id: id, note });
  if (error) return { error: 'The note was not saved. Please try again.', note };
  revalidatePath(`/admin/leads/${id}`);
  return { saved: Date.now() };
}
