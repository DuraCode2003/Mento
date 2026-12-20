import PageHero from '@/components/page-hero';
import { CtaBand } from '@/components/sections';
import { Accordion, JsonLd } from '@/components/ui';
import { allFaqs, faqGroups } from '@/content/faqs';
import { faqSchema, pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Frequently Asked Questions About Our Tutoring',
  description: 'Answers about Mento’s services, online sessions, Sinhala and English tutoring, consultations, pricing, scheduling and academic integrity.',
  path: '/faqs',
});

export default function FaqsPage() {
  return (
    <>
      <JsonLd data={faqSchema(allFaqs)} />
      <PageHero eyebrow="FAQs" title="Common questions answered clearly" trail={[{ href: '/faqs', label: 'FAQs' }]} intro="If your question is not here, send it to us and a person will reply." />
      <div className="section bg-card">
        <div className="container-page flex flex-col gap-12">
          {faqGroups.map((g) => (
            <section key={g.title} className="grid gap-4 lg:grid-cols-12 lg:gap-8">
              <h2 className="font-display text-headline-sm text-balance text-ink lg:col-span-4 lg:text-headline-md">{g.title}</h2>
              <div className="lg:col-span-8"><Accordion items={g.items} /></div>
            </section>
          ))}
        </div>
      </div>
      <CtaBand title="Still have a question?" />
    </>
  );
}
