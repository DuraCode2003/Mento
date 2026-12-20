import { ContactChannels } from '@/components/contact-section';
import EnquiryForm from '@/components/enquiry-form';
import PageHero from '@/components/page-hero';
import { CheckList } from '@/components/sections';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Contact Our Tutoring Team',
  description: 'Ask about one-to-one online tutoring for Sri Lankan students in Australia. Send a short enquiry and a person on the Mento team will reply.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact Us" title="Talk to our team" trail={[{ href: '/contact', label: 'Contact Us' }]} intro="Tell us what you are studying and what you would like to understand better. You can write in Sinhala or English." />
      <section className="section bg-card">
        <div className="container-page grid items-start gap-10 lg:grid-cols-12">
          <div className="lg:order-2 lg:col-span-7"><EnquiryForm /></div>
          <div className="flex flex-col gap-8 lg:order-1 lg:col-span-5">
            <ContactChannels />
            <div className="flex flex-col gap-4">
              <h2 className="font-display text-headline-sm text-ink">What happens next</h2>
              <CheckList items={[['A person on our team reads your message and replies.'], ['We talk about your learning needs and preferred language.'], ['If we can help, we recommend a tutor and send a quotation.']]} />
            </div>
            <div className="flex flex-col gap-2 border-l-2 border-accent pl-5">
              <h2 className="text-title text-ink">Please do not send</h2>
              <p>Assessment files, passwords, university login details, or identity documents. We will never ask for your university password.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
