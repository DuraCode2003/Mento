import PageHero from '@/components/page-hero';
import { CheckList, CtaBand, TutorGrid } from '@/components/sections';
import { SectionHeading } from '@/components/ui';
import { hasRealTutors } from '@/content/tutors';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Our Sri Lankan Tutors',
  description: 'Meet the Sri Lankan tutors who teach Mento students online, with their subject expertise, qualifications, experience and languages.',
  path: '/tutors',
  noindex: !hasRealTutors, // placeholder profiles stay out of search results
});

export default function TutorsPage() {
  return (
    <>
      <PageHero eyebrow="Our Tutors" title="The people who will teach you" trail={[{ href: '/tutors', label: 'Our Tutors' }]}
        intro={hasRealTutors ? 'Each profile lists qualifications our team has checked, published with the tutor’s consent.' : 'Tutor profiles will be published here after qualifications have been checked and each tutor has agreed to appear.'} />
      {hasRealTutors && <section className="section bg-card"><div className="container-page"><TutorGrid as="h2" /></div></section>}
      <section className="section border-t border-outline">
        <div className="container-page grid gap-8 lg:grid-cols-2">
          <SectionHeading eyebrow="Personally Matched" title="How we recommend a tutor">A person on our team makes each recommendation after talking with you.</SectionHeading>
          <CheckList items={[['Subject fit.', 'Someone who knows the area you are studying.'], ['Language.', 'Sinhala or English explanations, where a suitable tutor is available.'], ['Schedule.', 'Session times that work in your Australian time zone.'], ['Learning goals.', 'The kind of teaching that suits what you want to achieve.']]} />
        </div>
      </section>
      <CtaBand title="Tell us what you are studying" text="We will let you know whether we have a suitable tutor for your subject and language." />
    </>
  );
}
