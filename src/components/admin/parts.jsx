import Link from 'next/link';
import { STATUS_LABELS, formatDateTime, formatDay, sourceLabel, toDateInput } from '@/lib/lead-format';

const tone = {
  NEW: 'bg-accent text-ink', CONTACTED: 'bg-tinted text-ink', CONSULTATION: 'bg-tertiary text-ink',
  QUOTED: 'bg-secondary text-white', CONVERTED: 'bg-primary text-white', CLOSED: 'border border-muted text-body',
};
export const Status = ({ value }) => <span className={`inline-block whitespace-nowrap rounded-full px-2.5 py-1 text-label-sm ${tone[value]}`}>{STATUS_LABELS[value]}</span>;

export const PageTitle = ({ title, children }) => (
  <div className="flex flex-wrap items-end justify-between gap-4"><h1 className="font-display text-headline-md text-ink">{title}</h1>{children}</div>
);

export const Panel = ({ title, className = '', children }) => (
  <section className={`flex flex-col gap-4 rounded-md border border-outline bg-card p-5 ${className}`}>{title && <h2 className="text-title text-ink">{title}</h2>}{children}</section>
);

export function Table({ head, children, label }) {
  return (
    <div role="region" aria-label={label} tabIndex={0} className="overflow-x-auto">
      <table className="w-full text-left text-body-sm">
        <thead><tr className="border-b border-muted">{head.map((h) => <th key={h} scope="col" className="whitespace-nowrap px-3 py-2.5 text-label text-ink">{h}</th>)}</tr></thead>
        <tbody className="divide-y divide-outline">{children}</tbody>
      </table>
    </div>
  );
}
export const Td = ({ className = '', children }) => <td className={`px-3 py-3 align-top ${className}`}>{children}</td>;

export function LeadTable({ rows, now }) {
  return (
    <Table label="Leads" head={['Student', 'Status', 'Contact', 'Enquiry', 'Received', 'Follow-up', 'Assigned to', 'Source', 'Campaign']}>
      {rows.map((l) => {
        const due = l.follow_up_at && !['CONVERTED', 'CLOSED'].includes(l.status) && toDateInput(l.follow_up_at) <= toDateInput(now);
        return (
          <tr key={l.id} className="hover:bg-surface">
            <Td className="min-w-36"><Link href={`/admin/leads/${l.id}`} className="link">{l.full_name}</Link></Td>
            <Td><Status value={l.status} /></Td>
            <Td><span className="block">{l.email}</span><span className="block whitespace-nowrap">{l.whatsapp}</span></Td>
            <Td className="min-w-56"><span className="line-clamp-2">{l.message}</span></Td>
            <Td className="whitespace-nowrap">{formatDateTime(l.created_at)}</Td>
            <Td className="whitespace-nowrap">{l.follow_up_at ? <>{formatDay(l.follow_up_at)}{due && <span className="block font-semibold text-danger">Due</span>}</> : 'Not set'}</Td>
            <Td className="whitespace-nowrap">{l.assigned_name || 'Nobody yet'}</Td>
            <Td className="whitespace-nowrap">{sourceLabel(l.source)}</Td>
            <Td>{l.utm_campaign || 'None'}</Td>
          </tr>
        );
      })}
    </Table>
  );
}
