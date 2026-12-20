import PageHero from '@/components/page-hero';
import { CheckList, CtaBand } from '@/components/sections';
import { SectionHeading } from '@/components/ui';
import { steps } from '@/content/services';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'How Our Online Tutoring Works',
  description: 'From your first message to your first session: a personal consultation, a tutor recommendation and a clear quotation before any online tutoring begins.',
  path: '/how-it-works',
});

export default function HowItWorksPage() {
  return (
    <>
      <PageHero eyebrow="How It Works" title="From first message to first session" trail={[{ href: '/how-it-works', label: 'How It Works' }]}
        intro="You deal with people from start to finish, in five steps. We listen, recommend, and agree everything with you before tutoring begins." />
      <section className="section bg-card">
        <ol className="container-page flex flex-col">
          {steps.map((s, i) => (
            <li key={s.title} className="grid gap-3 border-b border-outline py-8 first:pt-0 last:border-0 last:pb-0 md:grid-cols-12 md:gap-8">
              <span aria-hidden className="font-display text-display-sm text-secondary md:col-span-1 lg:text-display">{i + 1}</span>
              <h2 className="font-display text-headline-sm text-balance text-ink md:col-span-4 lg:text-headline-md">{s.title}</h2>
              <div className="flex flex-col gap-2 md:col-span-7"><p className="font-semibold text-ink">{s.text}</p><p>{s.more}</p></div>
            </li>
          ))}
        </ol>
      </section>
      <section className="section border-t border-outline">
        <div className="container-page grid gap-8 lg:grid-cols-2">
          <SectionHeading eyebrow="Your First Message" title="What to tell us">A few lines are enough. Write in Sinhala or English, whichever is easier.</SectionHeading>
          <CheckList items={[['Your course and subject area'], ['What you find difficult, or the skill you want to build'], ['Your preferred language for explanations'], ['When you are usually free, in your Australian time zone']]} />
        </div>
      </section>
      <CtaBand title="Ready for step one?" />
    </>
  );
}
