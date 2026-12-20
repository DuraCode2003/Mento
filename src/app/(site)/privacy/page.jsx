import PolicyPage from '@/components/policy-page';
import { contact } from '@/config/site';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({ title: 'Privacy Policy', description: 'What personal details Mento collects when you enquire, why we collect them, who can see them, and how to ask for a copy or deletion.', path: '/privacy' });

export default function PrivacyPage() {
  return (
    <PolicyPage draft title="Privacy Policy" path="/privacy" intro="We ask for what we need to reply to you, and nothing more.">
      <p>This website is run by [registered business name], based in Sri Lanka (“Mento”, “we”). Last updated: [date].</p>
      <h2>What we collect</h2>
      <p><strong>When you send an enquiry:</strong> your name, email address, WhatsApp number if you give one, your message, and the time you sent it.</p>
      <p><strong>How you found us:</strong> the first page you opened, the website that sent you here, and any campaign tags in the link. Your browser holds this for the current tab and sends it only with an enquiry.</p>
      <p><strong>To prevent abuse:</strong> a scrambled form of your IP address, removed after about a day. We do not store the address itself in our enquiry records.</p>
      <p><strong>If you allow analytics:</strong> Google Analytics uses cookies to record page visits. It does not load unless you agree. You can change or withdraw that choice at any time with Analytics settings in the website footer.</p>
      <p>Please do not send assessment files, passwords, identity documents or health information.</p>
      <h2>Why we use it</h2>
      <p>We use your details to reply, discuss tutoring, prepare a quotation, keep notes of our conversations, and understand which channels bring enquiries. We do not sell your details. We will ask separately before sending marketing messages.</p>
      <h2>Who can see it</h2>
      <p>Authorised Mento staff can see enquiries. Our service providers process data for us: Supabase (database), Vercel (website hosting) and, if you allow it, Google (analytics). If you write to us on WhatsApp, Meta’s own terms also apply.</p>
      <h2>Where it is kept</h2>
      <p>Our team works in Sri Lanka, and our database is hosted in [database region]. Your details may therefore be handled outside Australia.</p>
      <h2>How long we keep it</h2>
      <p>We keep enquiries for [retention period] after our last contact, unless the law requires longer.</p>
      <h2>Your choices</h2>
      <p>You can ask for a copy of your details, ask us to correct or delete them, or make a complaint. Contact us at {contact.email ? <a href={contact.email.href}>{contact.email.label}</a> : '[privacy contact email]'}. We will reply within [response time]. If you are not satisfied, you may be able to complain to the Data Protection Authority of Sri Lanka or the Office of the Australian Information Commissioner.</p>
    </PolicyPage>
  );
}
