'use client';

import Link from 'next/link';
import { useActionState, useEffect, useId, useRef, useState } from 'react';
import { Mail } from 'lucide-react';
import { submitEnquiry } from '@/app/actions';
import { LIMITS, validateEnquiry } from '@/lib/enquiry-validation';
import { ATTRIBUTION_KEY } from './attribution-capture';
import { buttonClass } from './ui';

const ORDER = ['name', 'email', 'whatsapp', 'message', 'privacy'];
const HONEYPOT = 'mento_hp';

export default function EnquiryForm({ title = 'Send us an enquiry' }) {
  const [state, action, pending] = useActionState(submitEnquiry, { status: 'idle' });
  const [clientErrors, setClientErrors] = useState(null);
  const form = useRef(null);
  const result = useRef(null);
  const id = useId();
  const errors = clientErrors || state.errors || {};

  const focusFirst = (errs) => form.current?.elements[ORDER.find((k) => errs[k])]?.focus();

  useEffect(() => {
    if (state.status === 'invalid') focusFirst(state.errors);
    if (state.status === 'success' || state.status === 'error') result.current?.focus();
    if (state.status === 'success' && state.isNew) window.gtag?.('event', 'generate_lead', { method: 'enquiry_form' });
  }, [state]);

  function onSubmit(event) {
    if (pending) return event.preventDefault();
    const data = new FormData(event.currentTarget);
    const check = validateEnquiry({ ...Object.fromEntries(data), privacy: data.get('privacy') === 'on' });
    if (!check.ok) {
      event.preventDefault();
      setClientErrors(check.errors);
      focusFirst(check.errors);
      return;
    }
    setClientErrors(null);
    try {
      event.currentTarget.elements.attribution.value = sessionStorage.getItem(ATTRIBUTION_KEY) || '';
    } catch { /* source will show as not recorded */ }
  }

  if (state.status === 'success')
    return (
      <div ref={result} tabIndex={-1} role="status" className="flex flex-col gap-3 rounded-lg border border-outline bg-card p-6 shadow-sm outline-none lg:p-8">
        <h2 className="font-display text-headline-sm text-ink">Thank you. We have your enquiry.</h2>
        <p>Someone from the Mento team will contact you personally using the details you gave us.</p>
      </div>
    );

  const describedBy = (name, extra) => {
    const ids = [extra, errors[name] ? `${id}-${name}-error` : null].filter(Boolean);
    return ids.length ? ids.join(' ') : undefined;
  };
  const bind = (name, extra) => ({
    id: `${id}-${name}`, name,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': describedBy(name, extra),
    'aria-required': name === 'whatsapp' ? undefined : true,
  });
  const error = (name) => errors[name] && <p id={`${id}-${name}-error`} role="alert" className="text-body-sm font-semibold text-danger">{errors[name]}</p>;
  const label = (name, text) => <label htmlFor={`${id}-${name}`} className="text-label text-ink">{text}</label>;
  const summary = clientErrors || state.status === 'invalid' ? 'Please check the highlighted fields.' : null;

  return (
    <form ref={form} action={action} onSubmit={onSubmit} noValidate className="relative flex flex-col gap-5 rounded-lg border border-outline bg-card p-6 shadow-sm lg:p-8">
      <div className="flex flex-col gap-1">
        <h2 className="font-display text-headline-sm text-ink">{title}</h2>
        <p className="text-body-sm">Tell us what you would like to learn, and our team will reply personally.</p>
      </div>
      {summary && <p role="alert" className="text-body-sm font-semibold text-danger">{summary}</p>}
      <div className="flex flex-col gap-1.5">
        {label('name', 'Full name')}
        <input {...bind('name')} type="text" required maxLength={LIMITS.name} autoComplete="name" defaultValue={state.values?.name} className="field" />
        {error('name')}
      </div>
      <div className="flex flex-col gap-1.5">
        {label('email', 'Email')}
        <div className="relative">
          <Mail size={18} aria-hidden className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-body" />
          <input {...bind('email')} type="email" required maxLength={LIMITS.email} autoComplete="email" defaultValue={state.values?.email} className="field pl-11" />
        </div>
        {error('email')}
      </div>
      <div className="flex flex-col gap-1.5">
        {label('whatsapp', 'WhatsApp number (optional)')}
        <input {...bind('whatsapp')} type="tel" maxLength={LIMITS.whatsapp} autoComplete="tel" placeholder="+61 4XX XXX XXX" defaultValue={state.values?.whatsapp} className="field" />
        {error('whatsapp')}
      </div>
      <div className="flex flex-col gap-1.5">
        {label('message', 'How can we help you learn?')}
        <textarea {...bind('message', `${id}-message-hint`)} required rows={5} maxLength={LIMITS.message} defaultValue={state.values?.message} className="field" />
        <p id={`${id}-message-hint`} className="text-body-sm">For example, your subject, what you find difficult, and your preferred language. Please do not include passwords or assessment files.</p>
        {error('message')}
      </div>
      <div className="flex flex-col gap-1.5">
        <div className="flex items-start gap-3">
          <input {...bind('privacy')} type="checkbox" required className="mt-1 size-5 shrink-0 accent-secondary" />
          <label htmlFor={`${id}-privacy`} className="text-body-sm">I have read the <Link href="/privacy" className="link">Privacy Policy</Link> and understand that Mento will use these details to reply to my enquiry.</label>
        </div>
        {error('privacy')}
      </div>
      <div hidden aria-hidden="true">
        <input type="text" name={HONEYPOT} tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>
      <input type="hidden" name="attribution" />
      {state.status === 'error' && <p ref={result} tabIndex={-1} role="alert" className="rounded-base border border-danger p-4 text-body-sm text-danger outline-none">{state.message}</p>}
      <button type="submit" disabled={pending} className={buttonClass('primary', 'w-full sm:w-auto sm:self-start')}>{pending ? 'Sending…' : 'Send Enquiry'}</button>
    </form>
  );
}
