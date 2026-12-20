import { Languages, MonitorPlay, UserRoundCheck } from 'lucide-react';
import ContactSection from '@/components/contact-section';
import { CheckList, IntegritySection, Photo, PriceCard, StepCards, TutorGrid } from '@/components/sections';
import { Accordion, ButtonLink, JsonLd, SectionHeading } from '@/components/ui';
import { homeFaqs } from '@/content/faqs';
import { services } from '@/content/services';
import { hasRealTutors } from '@/content/tutors';
import { faqSchema, organizationSchema, pageMetadata } from '@/lib/seo';

const title = 'Mento | Academic Tutoring for Sri Lankan Students in Australia';
export const metadata = {
  ...pageMetadata({ title, description: 'One-to-one online tutoring from Sri Lankan tutors for Sri Lankan students at Australian universities. Explanations in Sinhala or English.', path: '/' }),
  title: { absolute: title },
};

const values = [
  [UserRoundCheck, 'Personalised Learning Support', 'Every student’s academic background and Australian university coursework are different. We tailor guidance to your specific learning goals.'],
  [MonitorPlay, 'Human Tutors', 'Learn directly from real tutors who explain complex concepts patiently, answer questions in real time, and mentor your academic habits.'],
  [Languages, 'Multilingual Guidance', 'Concept explanations available in Sinhala or English, subject to tutor availability, so language never stands in the way of understanding.'],
];

const reasons = [
  ['Sri Lankan tutors who understand your background:', 'Mentors familiar with the transition into Australian academic expectations.'],
  ['Explanations in Sinhala or English:', 'Clear concept teaching in your preferred language, subject to tutor availability.'],
  ['Personal consultations:', 'Our team speaks with you directly before recommending a tutor or arrangement.'],
  ['Flexible online tutoring:', 'Session times agreed around your Australian university schedule.'],
  ['Focus on independent learning:', 'Designed to build lasting academic confidence rather than dependency.'],
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={organizationSchema()} />
      <JsonLd data={faqSchema(homeFaqs)} />

      <section className="section">
        <div className="container-page grid items-center gap-6 lg:grid-cols-2 lg:gap-8">
          <div className="flex flex-col gap-4 lg:gap-6">
            <span className="eyebrow">Online tutoring for Sri Lankan students in Australia</span>
            <h1 className="font-display text-display-sm text-balance text-ink lg:text-display">Your growth starts with understanding.</h1>
            <p className="max-w-prose text-pretty lg:text-body-lg">Personalised academic tutoring and learning support from Sri Lankan tutors who understand your journey.</p>
            <div className="hidden gap-4 pt-2 lg:flex">
              <ButtonLink href="/contact" arrow>Talk to Our Team</ButtonLink>
              <ButtonLink href="/services" variant="secondary">Explore Our Services</ButtonLink>
            </div>
          </div>
          <Photo src="/images/student-studying.webp" alt="A student writing notes beside a laptop at a sunlit library desk" priority />
          <div className="flex flex-col gap-3 lg:hidden">
            <ButtonLink href="/contact" arrow>Talk to Our Team</ButtonLink>
            <ButtonLink href="/services" variant="secondary">Explore Our Services</ButtonLink>
          </div>
        </div>
      </section>

      <section className="section border-y border-outline bg-card">
        <div className="container-page flex flex-col gap-8">
          <SectionHeading eyebrow="Built on Human Guidance" title="Clarity, confidence, and culturally aware support" />
          <div className="grid gap-4 md:grid-cols-3 lg:gap-6">
            {values.map(([Icon, name, text]) => (
              <article key={name} className="flex flex-col gap-4 rounded-md border border-outline bg-surface p-6">
                <div className="flex items-center gap-3 lg:flex-col lg:items-start lg:gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-base bg-tinted text-primary"><Icon size={22} aria-hidden /></span>
                  <h3 className="text-title-lg text-ink">{name}</h3>
                </div>
                <p className="text-pretty">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="section">
        <div className="container-page flex flex-col gap-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading eyebrow="Our Services" title="Teaching that strengthens independent learning">All Mento services focus on teaching, concept clarity, and academic skill development, always preserving full student authorship.</SectionHeading>
            <ButtonLink href="/services" variant="secondary" className="shrink-0">Explore Our Services</ButtonLink>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {services.filter((s) => s.home).map(({ slug, title: name, summary, icon: Icon }) => (
              <article key={slug} className="flex flex-col gap-4 rounded-md border border-outline bg-card p-6 shadow-sm">
                <div className="flex items-center gap-3"><Icon size={22} aria-hidden className="shrink-0 text-secondary" /><h3 className="text-title-lg text-ink">{name}</h3></div>
                <p className="text-pretty">{summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section border-y border-outline bg-tinted">
        <div className="container-page grid items-center gap-8 lg:grid-cols-2">
          <Photo src="/images/tutor-and-student.webp" alt="A tutor and a student talking through notes and a chart on a laptop" />
          <div className="flex flex-col gap-6">
            <SectionHeading eyebrow="Why Mento?" title="Guidance that bridges Sri Lanka and Australia" />
            <CheckList items={reasons} />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-page flex flex-col gap-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading eyebrow="Meet Our Tutors" title="Dedicated academic mentors, personally matched">
              {hasRealTutors ? 'Every tutor profile shows qualifications our team has checked.' : 'Tutor profiles will be published here after qualifications have been checked and each tutor has agreed to appear.'}
            </SectionHeading>
            <ButtonLink href="/tutors" variant="secondary" className="shrink-0">Meet Our Tutors</ButtonLink>
          </div>
          <TutorGrid />
        </div>
      </section>

      <section className="section border-y border-outline bg-card">
        <div className="container-page flex flex-col gap-8">
          <SectionHeading eyebrow="How It Works" title="A personal, transparent five-step process">Our team discusses your learning needs with you and gives you a clear quotation. There is no automated matching and no checkout.</SectionHeading>
          <StepCards />
        </div>
      </section>

      <section className="section">
        <div className="container-page grid items-center gap-8 lg:grid-cols-2">
          <SectionHeading eyebrow="Pricing" title="Clear introductory tutoring, tailored ongoing support">Begin with an introductory one-to-one tutoring session. Further tutoring is quoted personally after your consultation.</SectionHeading>
          <PriceCard />
        </div>
      </section>

      <IntegritySection />

      <section className="section border-b border-outline bg-card">
        <div className="container-page grid gap-8 lg:grid-cols-12">
          <div className="flex flex-col items-start gap-4 lg:col-span-4">
            <SectionHeading eyebrow="FAQs" title="Common questions answered clearly" />
            <ButtonLink href="/faqs" variant="secondary">See All FAQs</ButtonLink>
          </div>
          <div className="lg:col-span-8"><Accordion items={homeFaqs} openFirst /></div>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
