import Link from 'next/link';
import { LeadTable, PageTitle, Panel } from '@/components/admin/parts';
import { must, requireAdmin } from '@/lib/admin';
import { alertsConfigured } from '@/lib/alerts';
import { STATUSES } from '@/lib/lead-format';

export const metadata = { title: 'Overview' };

const names = { NEW: 'New enquiries', CONTACTED: 'Contacted', CONSULTATION: 'Consultations', QUOTED: 'Quoted', CONVERTED: 'Converted', CLOSED: 'Closed' };

export default async function OverviewPage() {
  const { supabase } = await requireAdmin();
  const [counts, recent] = await Promise.all([must(supabase.rpc('lead_status_counts')), must(supabase.rpc('search_leads', { p_limit: 8 }))]);
  const tiles = [['Total enquiries', recent.total, '/admin/leads'], ...STATUSES.map((s) => [names[s], counts[s] || 0, `/admin/leads?status=${s}`])];
  return (
    <>
      <PageTitle title="Overview" />
      <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-md border border-outline bg-outline sm:grid-cols-4 xl:grid-cols-7">
        {tiles.map(([label, n, href], i) => (
          <li key={label} className={`bg-card ${i === 0 ? 'col-span-2 sm:col-span-2 xl:col-span-1' : ''}`}>
            <Link href={href} className="flex h-full flex-col gap-1 p-5 hover:bg-tinted"><span className="text-label text-body">{label}</span><span className="font-display text-headline-md tabular-nums text-ink">{n}</span></Link>
          </li>
        ))}
      </ul>
      <p className="text-body-sm">Each enquiry is counted under its current status. Times are in Sri Lankan time.{!alertsConfigured() && ' Email alerts are off, so check this page for new enquiries.'}</p>
      <Panel title="Recent enquiries">
        {recent.rows.length ? <LeadTable rows={recent.rows} now={new Date()} /> : <p>No enquiries yet. They will appear here as soon as someone sends the form.</p>}
        <Link href="/admin/leads" className="link self-start">See all leads</Link>
      </Panel>
    </>
  );
}
