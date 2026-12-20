import { ArrowRight, Mail, MessageCircle } from 'lucide-react';
import { contact } from '@/config/site';
import EnquiryForm from './enquiry-form';

const base = 'flex w-full items-center justify-between gap-4 rounded-base px-6 py-4 transition-colors';

function Channel({ item, title, icon: Icon, className, external }) {
  const inner = (label) => (
    <span className="flex min-w-0 items-center gap-3">
      <Icon size={22} aria-hidden className="shrink-0" />
      <span className="flex min-w-0 flex-col"><span className="text-label-lg">{title}</span><span className="break-all text-body-sm">{label}</span></span>
    </span>
  );
  if (!item) return null;
  return <a href={item.href} {...(external && { target: '_blank', rel: 'noopener noreferrer' })} className={`${base} ${className}`}>{inner(item.label)}<ArrowRight size={18} aria-hidden className="shrink-0" /></a>;
}

export function ContactChannels() {
  if (!contact.whatsapp && !contact.email) return null;
  return (
    <div className="flex flex-col gap-4">
      <Channel item={contact.whatsapp} title="Chat on WhatsApp" icon={MessageCircle} external className="bg-secondary text-white hover:bg-primary" />
      <Channel item={contact.email} title="Email Our Team" icon={Mail} className="border border-primary bg-card text-primary hover:bg-tinted" />
    </div>
  );
}

export default function ContactSection({ title = 'Let’s make your academic journey clearer.' }) {
  return (
    <section id="contact" className="section">
      <div className="container-page grid items-start gap-8 lg:grid-cols-12">
        <div className="flex flex-col gap-6 lg:col-span-5">
          <div className="flex flex-col gap-2">
            <span className="eyebrow">Get in Touch</span>
            <h2 className="h-section">{title}</h2>
            <p className="text-pretty">All enquiries are handled personally by the Mento team. There is no obligation, and nothing to pay on this website.</p>
          </div>
          <ContactChannels />
        </div>
        <div className="lg:col-span-7"><EnquiryForm /></div>
      </div>
    </section>
  );
}
