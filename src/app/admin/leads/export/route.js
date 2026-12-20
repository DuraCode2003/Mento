import { getAdmin, must } from '@/lib/admin';
import { toCsv } from '@/lib/csv';
import { STATUS_LABELS, filterArgs, formatDateTime, formatDay, readFilters, sourceLabel, toDateInput } from '@/lib/lead-format';
import { isSameOriginRequest } from '@/lib/same-origin';

const BATCH = 1000;

export async function GET(request) {
  if (!isSameOriginRequest(request)) return new Response('This download must be started from the admin pages.', { status: 403 });
  const admin = await getAdmin();
  if (!admin) return new Response('Please sign in.', { status: 401 });
  const args = filterArgs(readFilters(Object.fromEntries(new URL(request.url).searchParams)));
  if (!args.p_to) args.p_to = new Date().toISOString(); // new enquiries must not shift the batches
  const leads = [];
  for (;;) {
    const { rows } = await must(admin.supabase.rpc('search_leads', { ...args, p_limit: BATCH, p_offset: leads.length }));
    leads.push(...rows);
    if (rows.length < BATCH) break;
  }
  const csv = toCsv(
    ['Name', 'Email', 'WhatsApp', 'Message', 'Status', 'Source', 'Referring site', 'UTM source', 'UTM medium', 'Campaign', 'Landing page', 'Assigned to', 'Follow-up', 'Received (Sri Lanka)', 'Lead ID'],
    leads.map((l) => [l.full_name, l.email, l.whatsapp, l.message, STATUS_LABELS[l.status], sourceLabel(l.source), l.source_detail, l.utm_source, l.utm_medium, l.utm_campaign, l.landing_page, l.assigned_name, formatDay(l.follow_up_at), formatDateTime(l.created_at), l.id]),
  );
  return new Response(csv, {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="mento-leads-${toDateInput(new Date())}.csv"`,
      'Cache-Control': 'private, no-store',
    },
  });
}
