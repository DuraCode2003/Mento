import { SOURCE_LABELS, SOURCES } from './attribution.js';

export const STATUSES = ['NEW', 'CONTACTED', 'CONSULTATION', 'QUOTED', 'CONVERTED', 'CLOSED'];
export const STATUS_LABELS = { NEW: 'New', CONTACTED: 'Contacted', CONSULTATION: 'Consultation', QUOTED: 'Quoted', CONVERTED: 'Converted', CLOSED: 'Closed' };
export const sourceLabel = (s) => SOURCE_LABELS[s] || 'Not recorded';

// The team works in Sri Lanka, so dashboard dates use Sri Lankan time (UTC+5:30, no daylight saving).
const TZ = 'Asia/Colombo';
const OFFSET = '+05:30';
const DAY = 86_400_000;
const full = new Intl.DateTimeFormat('en-AU', { dateStyle: 'medium', timeStyle: 'short', timeZone: TZ });
const short = new Intl.DateTimeFormat('en-AU', { dateStyle: 'medium', timeZone: TZ });
export const formatDateTime = (v) => (v ? full.format(new Date(v)) : '');
export const formatDay = (v) => (v ? short.format(new Date(v)) : '');
export const toDateInput = (v) => (v ? new Date(new Date(v).getTime() + 19_800_000).toISOString().slice(0, 10) : '');

/** Start of a yyyy-mm-dd day in Sri Lanka as an ISO string, or null when the date is not valid. */
export function dayStart(value, addDays = 0) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value || '')) return null;
  const d = new Date(`${value}T00:00:00${OFFSET}`);
  if (Number.isNaN(d.getTime()) || toDateInput(d) !== value) return null;
  return new Date(d.getTime() + addDays * DAY).toISOString();
}

const one = (v) => (typeof v === 'string' ? v.trim() : '');

/** Reads the filters in a URL. Anything unexpected is ignored. */
export function readFilters(params) {
  const f = { q: one(params.q).slice(0, 100), status: one(params.status), source: one(params.source), from: one(params.from), to: one(params.to) };
  if (!STATUSES.includes(f.status)) f.status = '';
  if (![...SOURCES, 'unrecorded'].includes(f.source)) f.source = '';
  if (!dayStart(f.from)) f.from = '';
  if (!dayStart(f.to)) f.to = '';
  return f;
}

export const filterArgs = (f) => ({
  p_query: f.q || null, p_status: f.status || null, p_source: f.source || null,
  p_from: dayStart(f.from), p_to: dayStart(f.to, 1),
});

export const filterQuery = (f, extra = {}) => new URLSearchParams(Object.entries({ ...f, ...extra }).filter(([, v]) => v)).toString();
