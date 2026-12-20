import { notFound } from 'next/navigation';
import EnquiryForm from '@/components/enquiry-form';
import { CheckList, IntegritySection, StepCards } from '@/components/sections';
import { SectionHeading } from '@/components/ui';
import { campaigns } from '@/content/campaigns';
import { pageMetadata } from '@/lib/seo';

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(campaigns).map((slug) => ({ slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const c = campaigns[slug];
  return c ? pageMetadata({ title: c.eyebrow, description: c.intro, path: `/start/${slug}`, noindex: true }) : {};
}

export default async function CampaignPage({ params }) {
  const c = campaigns[(await params).slug];
  if (!c) notFound();
  return (
    <>
      <section className="section">
        <div className="container-page grid items-start gap-10 lg:grid-cols-2">
          <div className="flex flex-col gap-6 lg:pt-8">
            <span className="eyebrow">{c.eyebrow}</span>
            <h1 className="font-display text-display-sm text-balance text-ink lg:text-display">{c.title}</h1>
            <p className="lg:text-body-lg">{c.intro}</p>
            <CheckList items={c.points.map((p) => [p])} />
          </div>
          <EnquiryForm title="Ask about tutoring" />
        </div>
      </section>
      <section className="section border-t border-outline bg-card"><div className="container-page flex flex-col gap-8"><SectionHeading eyebrow="How It Works" title="What happens after you enquire" /><StepCards /></div></section>
      <IntegritySection />
    </>
  );
}
