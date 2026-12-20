import Link from 'next/link';
import { LeadTable, PageTitle, Panel } from '@/components/admin/parts';
import { buttonClass } from '@/components/ui';
import { must, requireAdmin } from '@/lib/admin';
import { SOURCES } from '@/lib/attribution';
import { STATUSES, STATUS_LABELS, filterArgs, filterQuery, readFilters, sourceLabel } from '@/lib/lead-format';

export const metadata = { title: 'Leads' };
const SIZE = 25;

export default async function LeadsPage({ searchParams }) {
  const { supabase } = await requireAdmin();
  const params = await searchParams;
  const f = readFilters(params);
  const page = Math.min(Math.max(parseInt(params.page, 10) || 1, 1), 10000);
  const { total, rows } = await must(supabase.rpc('search_leads', { ...filterArgs(f), p_limit: SIZE, p_offset: (page - 1) * SIZE }));
  const pages = Math.max(1, Math.ceil(total / SIZE));
  const filtered = Object.values(f).some(Boolean);
  const label = 'flex flex-col gap-1.5 text-label text-ink';
  return (
    <>
      <PageTitle title="Leads"><a href={`/admin/leads/export?${filterQuery(f)}`} className={buttonClass('secondary')}>Export {filtered ? 'These Results' : 'All'} to CSV</a></PageTitle>
      <Panel>
        <form key={filterQuery(f)} className="grid items-end gap-4 sm:grid-cols-2 xl:grid-cols-[2fr_1fr_1fr_1fr_1fr_auto]">
          <label className={`${label} sm:col-span-2 xl:col-span-1`}>Search<input type="search" name="q" defaultValue={f.q} placeholder="Name, email, number or message" className="field" /></label>
          <label className={label}>Status<select name="status" defaultValue={f.status} className="field"><option value="">All</option>{STATUSES.map((s) => <option key={s} value={s}>{STATUS_LABELS[s]}</option>)}</select></label>
          <label className={label}>Source<select name="source" defaultValue={f.source} className="field"><option value="">All</option>{[...SOURCES, 'unrecorded'].map((s) => <option key={s} value={s}>{sourceLabel(s)}</option>)}</select></label>
          <label className={label}>From<input type="date" name="from" defaultValue={f.from} className="field" /></label>
          <label className={label}>To<input type="date" name="to" defaultValue={f.to} className="field" /></label>
          <div className="flex items-center gap-4"><button className={buttonClass()}>Filter</button>{filtered && <Link href="/admin/leads" className="link">Clear</Link>}</div>
        </form>
      </Panel>
      <Panel>
        <p role="status">{total} {total === 1 ? 'lead' : 'leads'}{filtered && ' found with these filters'}</p>
        {rows.length > 0 && <LeadTable rows={rows} now={new Date()} />}
        {pages > 1 && (
          <nav aria-label="Pages" className="flex items-center gap-4">
            {page > 1 && <Link className="link" href={`?${filterQuery(f, { page: page - 1 })}`}>Previous</Link>}
            <span>Page {page} of {pages}</span>
            {page < pages && <Link className="link" href={`?${filterQuery(f, { page: page + 1 })}`}>Next</Link>}
          </nav>
        )}
      </Panel>
    </>
  );
}
