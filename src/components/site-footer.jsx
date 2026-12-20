import Image from 'next/image';
import Link from 'next/link';
import { AnalyticsSettings } from '@/components/analytics';
import { contact, navigation, site } from '@/config/site';
import { services } from '@/content/services';

const Column = ({ title, className, children }) => (
  <div className={`flex flex-col gap-3 ${className}`}>
    <h2 className="text-label uppercase tracking-wider text-white">{title}</h2>
    <ul className="flex flex-col gap-2">{children}</ul>
  </div>
);
const Item = ({ href, children }) => (
  <li><Link href={href} className="inline-block py-0.5 hover:text-white hover:underline">{children}</Link></li>
);

export default function SiteFooter() {
  return (
    <footer className="on-dark bg-footer py-12 text-body-sm text-footer-muted">
      <div className="container-page flex flex-col gap-8">
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-12">
          <div className="flex flex-col gap-4 sm:col-span-2 md:col-span-4">
            <Image src="/images/mento-logo-reversed.png" alt="Mento" width={243} height={71} className="h-8 w-auto self-start" />
            <p className="max-w-xs">Personalised academic tutoring and learning support, online from Sri Lanka, for Sri Lankan students studying in Australia.</p>
          </div>
          <Column title="Navigation" className="md:col-span-2">
            {[...navigation, { href: '/faqs', label: 'FAQs' }, { href: '/articles', label: 'Articles' }].map((n) => <Item key={n.href} href={n.href}>{n.label}</Item>)}
          </Column>
          <Column title="Services" className="md:col-span-3">
            {services.map((s) => <Item key={s.slug} href={`/services#${s.slug}`}>{s.title}</Item>)}
          </Column>
          <Column title="Contact" className="md:col-span-3">
            <Item href="/contact">Send an enquiry</Item>
            {contact.email && <li><a className="break-all hover:text-white hover:underline" href={contact.email.href}>{contact.email.label}</a></li>}
            {contact.whatsapp && <li><a className="hover:text-white hover:underline" href={contact.whatsapp.href} target="_blank" rel="noopener noreferrer">WhatsApp {contact.whatsapp.label}</a></li>}
            {contact.social.map(([label, href]) => <li key={label}><a className="hover:text-white hover:underline" href={href} target="_blank" rel="noopener noreferrer">{label}</a></li>)}
          </Column>
        </div>
        <div className="flex flex-col items-start justify-between gap-4 border-t border-secondary pt-6 sm:flex-row sm:items-center">
          <span>{site.legalLine}</span>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/academic-integrity" className="hover:text-white hover:underline">Academic Integrity</Link>
            <Link href="/privacy" className="hover:text-white hover:underline">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white hover:underline">Terms and Conditions</Link>
            <AnalyticsSettings gaId={site.gaId} />
          </div>
        </div>
      </div>
    </footer>
  );
}
