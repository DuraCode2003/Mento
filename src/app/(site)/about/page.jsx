import PageHero from '@/components/page-hero';
import { CheckList, CtaBand, IntegritySection, Photo } from '@/components/sections';
import { ButtonLink, SectionHeading } from '@/components/ui';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'About Mento: Sri Lankan Tutors, Human-Led Teaching',
  description: 'Mento is a Sri Lankan tutoring agency helping Sri Lankan students in Australia understand their studies through personal, human-led online teaching.',
  path: '/about',
});

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About Us" title="Tutoring from people who know where you started" trail={[{ href: '/about', label: 'About Us' }]}
        intro="Mento is an academic tutoring and learning-support agency. Our tutors teach online from Sri Lanka, for Sri Lankan students studying in Australia." />
      <section className="section bg-card">
        <div className="container-page grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <Photo src="/images/tutor-and-student.webp" alt="A tutor and a student talking through notes and a chart on a laptop" />
          <div className="flex flex-col gap-4">
            <SectionHeading eyebrow="Our Mission" title="Help students understand, so they can do it themselves" />
            <p>Studying in Australia can mean learning a new academic culture and difficult subject matter at the same time, often in a second language. A rubric, a referencing style or a seminar discussion may work very differently from what you knew at home.</p>
            <p>We want Sri Lankan students to have someone to turn to who can explain an idea patiently, in Sinhala or English, until it makes sense.</p>
          </div>
        </div>
      </section>
      <section className="section border-y border-outline">
        <div className="container-page grid gap-8 lg:grid-cols-2">
          <SectionHeading eyebrow="Our Approach" title="Taught by a person, shaped around you">We are a team of Sri Lankan tutors and academic specialists. We start with a conversation, because two students in the same unit rarely need the same help.</SectionHeading>
          <CheckList items={[
            ['Human-led teaching.', 'A tutor listens, explains, and changes approach when something is not clear.'],
            ['Personal learning.', 'Sessions follow your goals, your pace, and your preferred language where a tutor is available.'],
            ['Clear arrangements.', 'You know the scope and the price before you decide.'],
            ['Honest advice.', 'If we are not the right fit, or your university offers free support that would help, we will say so.'],
          ]} />
        </div>
      </section>
      <section className="section bg-card">
        <div className="container-page flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading eyebrow="Our Team" title="Sri Lankan tutors, teaching online">We are based in Sri Lanka and do not have an office in Australia. Meeting online lets us support students in any Australian state or territory.</SectionHeading>
          <ButtonLink href="/tutors" variant="secondary" className="shrink-0">Meet Our Tutors</ButtonLink>
        </div>
      </section>
      <IntegritySection />
      <CtaBand />
    </>
  );
}
