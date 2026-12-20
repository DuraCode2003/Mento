import PageHero from '@/components/page-hero';
import { CheckList, CtaBand, PriceCard } from '@/components/sections';
import { Accordion, SectionHeading } from '@/components/ui';
import { faqGroups } from '@/content/faqs';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Tutoring Prices in Australian Dollars',
  description: 'Introductory one-to-one online tutoring at AUD 55. Further tutoring is quoted personally after a consultation, with the scope agreed before you decide.',
  path: '/pricing',
});

export default function PricingPage() {
  return (
    <>
      <PageHero eyebrow="Pricing" title="A clear place to start" trail={[{ href: '/pricing', label: 'Pricing' }]}
        intro="One introductory price, then a personal quotation for anything further. You always know the cost before you decide." />
      <section className="section bg-card">
        <div className="container-page grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
          <PriceCard as="h2" />
          <div className="flex flex-col gap-6">
            <SectionHeading eyebrow="Ongoing Tutoring" title="What your quotation depends on">We price tutoring time and preparation. We never price by assignment, because we do not do assignments.</SectionHeading>
            <CheckList items={[['The number and length of sessions'], ['Your subject and level of study'], ['Specialist tutor availability'], ['Preparation your tutor needs to teach the topic']]} />
          </div>
        </div>
      </section>
      <section className="section border-t border-outline">
        <div className="container-page grid gap-8 lg:grid-cols-2">
          <SectionHeading eyebrow="Why Our Prices Work" title="Based in Sri Lanka, focused on teaching" />
          <p className="lg:text-body-lg">Our tutors and team work from Sri Lanka, so our operating costs are lower than they would be in Australia. That helps us keep one-to-one teaching affordable while tutors still have time to prepare properly.</p>
        </div>
      </section>
      <section className="section border-t border-outline bg-card">
        <div className="container-page grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4"><SectionHeading eyebrow="FAQs" title="Questions about pricing" /></div>
          <div className="lg:col-span-8"><Accordion items={faqGroups.find((g) => g.title === 'Consultations and pricing').items} /></div>
        </div>
      </section>
      <CtaBand title="Ask for a personal quotation" />
    </>
  );
}
