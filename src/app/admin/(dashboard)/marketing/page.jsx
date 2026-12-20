import Link from 'next/link';
import { PageTitle, Panel, Table, Td } from '@/components/admin/parts';
import { must, requireAdmin } from '@/lib/admin';
import { getVisits } from '@/lib/ga4';
import { sourceLabel } from '@/lib/lead-format';

export const metadata = { title: 'Marketing' };
const RANGES = [7, 30, 90, 365];

const Figure = ({ label, value, note }) => <div className="flex flex-col gap-1 bg-card p-5"><dt className="text-label text-body">{label}</dt><dd><span className="block font-display text-headline-md tabular-nums text-ink">{value}</span><span className="block text-body-sm">{note}</span></dd></div>;

export default async function MarketingPage({ searchParams }) {
  const { supabase } = await requireAdmin();
  const wanted = Number((await searchParams).days);
  const days = RANGES.includes(wanted) ? wanted : 30;
  const from = new Date(new Date().getTime() - days * 86_400_000).toISOString();
  const [m, visits] = await Promise.all([must(supabase.rpc('lead_marketing_summary', { p_from: from })), getVisits(days)]);
  const unavailable = visits.state === 'off' ? 'Unavailable: Google Analytics credentials are not set' : 'Unavailable: Google Analytics did not respond';
  const ok = visits.state === 'ok';
  const most = Math.max(1, ...m.sources.map((s) => s.leads));

  return (
    <>
      <PageTitle title="Marketing">
        <nav aria-label="Date range" className="flex flex-wrap gap-2">
          {RANGES.map((d) => <Link key={d} href={`?days=${d}`} aria-current={d === days ? 'true' : undefined} className={`flex min-h-11 items-center rounded-base border px-4 text-label ${d === days ? 'border-primary bg-primary text-white' : 'border-muted bg-card text-ink hover:bg-tinted'}`}>{d} days</Link>)}
        </nav>
      </PageTitle>
      <dl className="grid gap-px overflow-hidden rounded-md border border-outline bg-outline sm:grid-cols-2 xl:grid-cols-4">
        <Figure label="Website visits" value={ok ? visits.sessions.toLocaleString('en-AU') : 'Unavailable'} note={ok ? 'Google Analytics sessions, only from visitors who allowed analytics' : unavailable} />
        <Figure label="Enquiries" value={m.total} note="From the enquiry form" />
        <Figure label="Enquiries that converted" value={m.total ? `${Math.round((m.converted / m.total) * 100)}%` : 'No data yet'} note={m.total ? `${m.converted} of ${m.total} enquiries` : 'Needs at least one enquiry'} />
        <Figure label="Enquiries per 100 visits" value={ok && visits.sessions ? ((m.total / visits.sessions) * 100).toFixed(1) : 'Unavailable'} note={ok ? 'An estimate. Visits from people who declined analytics are not counted, so the true rate is lower' : unavailable} />
      </dl>
      <div className="grid items-start gap-6 xl:grid-cols-2">
        <Panel title="Where enquiries came from">
          {m.sources.length ? (
            <Table label="Enquiries by source" head={['Source', 'Enquiries', 'Converted']}>
              {m.sources.map((s) => <tr key={s.source || 'none'}><Td className="w-full"><span className="text-ink">{sourceLabel(s.source)}</span><span aria-hidden className="mt-1.5 block h-1.5 rounded-full bg-secondary" style={{ width: `${(s.leads / most) * 100}%` }} /></Td><Td className="tabular-nums">{s.leads}</Td><Td className="tabular-nums">{s.converted}</Td></tr>)}
            </Table>
          ) : <p className="text-body-sm">No enquiries in this period.</p>}
        </Panel>
        <Panel title="Campaigns">
          {m.campaigns.length ? (
            <Table label="Enquiries by campaign" head={['Campaign', 'Source and medium', 'Enquiries', 'Converted']}>
              {m.campaigns.map((c) => <tr key={`${c.campaign}|${c.source}|${c.medium}`}><Td className="text-ink">{c.campaign}</Td><Td>{[c.source, c.medium].filter(Boolean).join(' / ') || 'Not tagged'}</Td><Td className="tabular-nums">{c.leads}</Td><Td className="tabular-nums">{c.converted}</Td></tr>)}
            </Table>
          ) : <p className="text-body-sm">No enquiries came from links with a campaign tag in this period.</p>}
        </Panel>
        <Panel title="First pages seen by people who enquired">
          {m.landing_pages.length ? <Table label="Landing pages of enquiries" head={['Page', 'Enquiries']}>{m.landing_pages.map((p) => <tr key={p.path}><Td className="w-full break-all text-ink">{p.path}</Td><Td className="tabular-nums">{p.leads}</Td></tr>)}</Table> : <p className="text-body-sm">No landing pages recorded in this period.</p>}
        </Panel>
        <Panel title="Popular landing pages for all visits">
          {ok ? (visits.pages.length ? <Table label="Landing pages of visits" head={['Page', 'Visits']}>{visits.pages.map((p) => <tr key={p.path}><Td className="w-full break-all text-ink">{p.path}</Td><Td className="tabular-nums">{p.sessions.toLocaleString('en-AU')}</Td></tr>)}</Table> : <p className="text-body-sm">Google Analytics has no visits for this period.</p>) : <p className="text-body-sm">{unavailable}. See docs/setup.md.</p>}
        </Panel>
      </div>
      <p className="text-body-sm">Only enquiries sent through the website form are counted. Messages sent straight to WhatsApp or email are not.</p>
    </>
  );
}
