import Link from 'next/link';
import { notFound } from 'next/navigation';
import { LeadForm, NoteForm } from '@/components/admin/forms';
import { PageTitle, Panel, Status } from '@/components/admin/parts';
import { must, requireAdmin } from '@/lib/admin';
import { STATUS_LABELS, formatDateTime, sourceLabel, toDateInput } from '@/lib/lead-format';

export const metadata = { title: 'Lead' };

export default async function LeadPage({ params }) {
  const { supabase } = await requireAdmin();
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const lead = await must(supabase.from('leads').select('*').eq('id', id).maybeSingle());
  if (!lead) notFound();
  const [notes, history, staff] = await Promise.all([
    must(supabase.from('lead_notes').select('*').eq('lead_id', id).order('created_at', { ascending: false })),
    must(supabase.from('lead_status_history').select('*').eq('lead_id', id).order('created_at', { ascending: false })),
    must(supabase.from('admin_users').select('user_id, full_name, active').order('full_name', { ascending: true })),
  ]);
  const name = (uid) => staff.find((s) => s.user_id === uid)?.full_name || 'Former staff member';
  const wa = lead.whatsapp?.startsWith('+') ? lead.whatsapp.replace(/\D/g, '') : null;
  const facts = [
    ['Email', <a key="e" className="link break-all" href={`mailto:${lead.email}`}>{lead.email}</a>],
    ['WhatsApp', lead.whatsapp ? (wa ? <a key="w" className="link" href={`https://wa.me/${wa}`} target="_blank" rel="noopener noreferrer">{lead.whatsapp}</a> : lead.whatsapp) : 'Not given'],
    ['Received', formatDateTime(lead.created_at)],
    ['Last updated', formatDateTime(lead.updated_at)],
    ['Source', sourceLabel(lead.source)],
    ['Referring site', lead.source_detail],
    ['Landing page', lead.landing_page],
    ['Campaign', [lead.utm_campaign, lead.utm_source, lead.utm_medium].filter(Boolean).join(' / ')],
  ].filter(([, v]) => v);

  return (
    <>
      <Link href="/admin/leads" className="link self-start">Back to leads</Link>
      <PageTitle title={lead.full_name}><Status value={lead.status} /></PageTitle>
      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
        <div className="flex min-w-0 flex-col gap-6">
          <Panel title="Enquiry">
            <p className="whitespace-pre-wrap break-words text-ink">{lead.message}</p>
            <dl className="grid gap-x-6 gap-y-3 border-t border-outline pt-4 text-body-sm sm:grid-cols-2">{facts.map(([k, v]) => <div key={k}><dt className="font-semibold text-ink">{k}</dt><dd>{v}</dd></div>)}</dl>
          </Panel>
          <Panel title="Internal notes">
            <NoteForm id={id} />
            {notes.length ? <ul className="divide-y divide-outline">{notes.map((n) => <li key={n.id} className="py-4"><p className="whitespace-pre-wrap break-words text-ink">{n.note}</p><p className="text-body-sm">{name(n.admin_user_id)}, {formatDateTime(n.created_at)}</p></li>)}</ul> : <p className="text-body-sm">No notes yet. Only staff can see notes.</p>}
          </Panel>
        </div>
        <div className="flex flex-col gap-6">
          <Panel title="Manage"><LeadForm id={id} status={lead.status} assignedTo={lead.assigned_to} followUp={toDateInput(lead.follow_up_at)} staff={staff.filter((s) => s.active || s.user_id === lead.assigned_to)} /></Panel>
          <Panel title="Status history">
            <ol className="flex flex-col gap-4 text-body-sm">
              {history.map((h) => <li key={h.id}><span className="block font-semibold text-ink">{h.previous_status ? `${STATUS_LABELS[h.previous_status]} to ${STATUS_LABELS[h.new_status]}` : 'Enquiry received'}</span>{h.admin_user_id ? `${name(h.admin_user_id)}, ` : ''}{formatDateTime(h.created_at)}</li>)}
            </ol>
          </Panel>
        </div>
      </div>
    </>
  );
}
