'use client';

import { useActionState } from 'react';
import { addNote, signIn, updateLead } from '@/app/admin/actions';
import { buttonClass } from '@/components/ui';
import { STATUSES, STATUS_LABELS } from '@/lib/lead-format';

const Field = ({ label, children }) => <label className="flex flex-col gap-1.5 text-label text-ink">{label}{children}</label>;
const Result = ({ state }) => (
  <p role="status" className={`text-body-sm ${state?.error ? 'font-semibold text-danger' : 'text-secondary'}`}>{state?.error || (state?.saved ? 'Saved.' : '')}</p>
);

export function LoginForm() {
  const [state, action, pending] = useActionState(signIn, null);
  return (
    <form action={action} className="flex flex-col gap-5">
      <Field label="Email"><input name="email" type="email" required autoComplete="username" defaultValue={state?.email} aria-required="true" className="field" /></Field>
      <Field label="Password"><input name="password" type="password" required autoComplete="current-password" aria-required="true" className="field" /></Field>
      {state?.error && <p role="alert" className="text-body-sm font-semibold text-danger">{state.error}</p>}
      <button disabled={pending} className={buttonClass()}>{pending ? 'Signing in…' : 'Sign In'}</button>
    </form>
  );
}

export function LeadForm({ id, status, assignedTo, followUp, staff }) {
  const [state, action, pending] = useActionState(updateLead, null);
  return (
    <form action={action} key={`${status}-${assignedTo}-${followUp}`} className="flex flex-col gap-4">
      <input type="hidden" name="id" value={id} />
      <Field label="Status">
        <select name="status" defaultValue={status} className="field">{STATUSES.map((s) => <option key={s} value={s}>{STATUS_LABELS[s]}</option>)}</select>
      </Field>
      <Field label="Assigned to">
        <select name="assigned_to" defaultValue={assignedTo || ''} className="field">
          <option value="">Nobody yet</option>
          {staff.map((s) => <option key={s.user_id} value={s.user_id}>{s.full_name}{s.active ? '' : ' (no longer active)'}</option>)}
        </select>
      </Field>
      <Field label="Next follow-up"><input type="date" name="follow_up" defaultValue={followUp} className="field" /></Field>
      <button disabled={pending} className={buttonClass()}>{pending ? 'Saving…' : 'Save Changes'}</button>
      <Result state={state} />
    </form>
  );
}

export function NoteForm({ id }) {
  const [state, action, pending] = useActionState(addNote, null);
  return (
    <form action={action} className="flex flex-col gap-3">
      <input type="hidden" name="id" value={id} />
      <Field label="Add an internal note"><textarea name="note" required rows={3} maxLength={4000} defaultValue={state?.note} className="field" /></Field>
      <div className="flex items-center gap-4"><button disabled={pending} className={buttonClass('secondary')}>{pending ? 'Saving…' : 'Add Note'}</button><Result state={state} /></div>
    </form>
  );
}
