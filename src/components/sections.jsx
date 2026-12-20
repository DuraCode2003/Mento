import Image from 'next/image';
import { CircleCheck, CircleUserRound, Lightbulb, ShieldCheck, TrendingUp } from 'lucide-react';
import { pricing } from '@/config/site';
import { steps } from '@/content/services';
import { displayTutors } from '@/content/tutors';
import { ButtonLink } from './ui';

export function Photo({ src, alt, priority }) {
  return (
    <div className="overflow-hidden rounded-lg border border-outline bg-card shadow-sm">
      <Image src={src} alt={alt} width={1200} height={896} priority={priority} sizes="(min-width: 1200px) 572px, (min-width: 1024px) 48vw, 100vw" className="aspect-[4/3] w-full object-cover" />
    </div>
  );
}

export const CheckList = ({ items }) => (
  <ul className="flex flex-col gap-4">
    {items.map(([lead, text]) => (
      <li key={lead} className="flex items-start gap-4">
        <CircleCheck size={22} aria-hidden className="mt-0.5 shrink-0 text-secondary" />
        <span>{text ? <><strong className="font-semibold text-ink">{lead}</strong> {text}</> : lead}</span>
      </li>
    ))}
  </ul>
);

export const StepCards = () => (
  <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
    {steps.map((s, i) => (
      <li key={s.title} className="flex flex-col gap-2 rounded-md border border-outline bg-surface p-5">
        <span aria-hidden className="font-display text-headline-md text-secondary">{i + 1}</span>
        <h3 className="text-title text-ink">{s.title}</h3>
        <p className="text-body-sm">{s.text}</p>
      </li>
    ))}
  </ol>
);

export function TutorCard({ tutor, as: Heading = 'h3' }) {
  const rows = [['Subject expertise', tutor.subjects], ['Qualifications', tutor.qualifications], ['Experience', tutor.experience], ['Languages', tutor.languages]];
  return (
    <article className="flex h-full flex-col gap-4 rounded-md border border-outline bg-card p-6">
      {tutor.photo ? (
        <Image src={tutor.photo} alt={`${tutor.name}, Mento tutor`} width={640} height={480} sizes="(min-width: 768px) 360px, 100vw" className="aspect-[4/3] rounded-base object-cover" />
      ) : (
        <div className="flex aspect-[4/3] flex-col items-center justify-center gap-2 rounded-base border border-outline bg-tinted text-primary">
          <CircleUserRound size={36} strokeWidth={1.5} aria-hidden />
          <span className="text-label-sm text-body">{tutor.placeholder ? 'Tutor portrait placeholder' : 'Photo coming soon'}</span>
        </div>
      )}
      {tutor.placeholder && <span className="self-start rounded-full bg-tinted px-3 py-1 text-label-sm text-primary">Sample profile placeholder</span>}
      <Heading className="text-title-lg text-ink">{tutor.name}</Heading>
      <dl className="flex flex-col gap-1 text-body-sm">
        {rows.map(([k, v]) => v && <div key={k}><dt className="inline font-semibold text-ink">{k}: </dt><dd className="inline">{v}</dd></div>)}
      </dl>
      {tutor.bio && <p className="text-body-sm">{tutor.bio}</p>}
    </article>
  );
}

export const TutorGrid = ({ as }) => (
  displayTutors.length ? <div className="grid gap-6 md:grid-cols-3">{displayTutors.map((t, i) => <TutorCard key={t.name || i} tutor={t} as={as} />)}</div> : null
);

export function PriceCard({ as: Heading = 'h3' }) {
  const { currency, amount, durationMinutes, inclusions } = pricing;
  return (
    <article className="flex flex-col gap-6 rounded-lg border border-outline bg-card p-6 shadow-sm lg:p-8">
      <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-2 border-b border-outline pb-4">
        <div>
          <Heading className="text-title-lg text-ink">Introductory One-to-One Session</Heading>
          <p className="text-body-sm">{durationMinutes ? `${durationMinutes} minutes, live online` : 'Live online tutoring session'}</p>
        </div>
        <span className="font-display text-headline text-primary">{currency} {amount}</span>
      </div>
      {inclusions.length > 0 && <CheckList items={inclusions.map((i) => [i])} />}
      <p>
        {durationMinutes && inclusions.length ? '' : 'Session duration and exact inclusions are confirmed by the Mento team during your consultation. '}
        Other tutoring arrangements are quoted personally, based on the agreed scope.
      </p>
      <ButtonLink href="/contact" className="self-start">Discuss Your Requirements</ButtonLink>
    </article>
  );
}

const principles = [
  [ShieldCheck, 'Student Authorship', 'Students remain the sole authors of all assessed work and submissions.'],
  [Lightbulb, 'Concept Clarity', 'Tutors explain underlying concepts, research methods, and academic skills.'],
  [TrendingUp, 'Independent Growth', 'Constructive feedback supports genuine learning and long-term improvement.'],
];

export function IntegritySection() {
  return (
    <section className="on-dark section bg-primary text-footer-muted">
      <div className="container-page grid items-start gap-8 lg:grid-cols-12">
        <div className="flex flex-col gap-4 lg:col-span-5">
          <span className="inline-flex items-center gap-2 text-label uppercase tracking-wider text-accent"><span aria-hidden className="size-2 rounded-full bg-accent" />Academic Integrity</span>
          <h2 className="font-display text-headline-md text-balance text-white lg:text-headline">Legitimate tutoring that respects university standards</h2>
          <p>Mento is a tutoring and learning-support agency. We teach. We never complete assessed work, and we ask every student to follow their university’s rules.</p>
          <ButtonLink href="/academic-integrity" variant="onDark" className="self-start">Read Our Integrity Policy</ButtonLink>
        </div>
        <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
          {principles.map(([Icon, title, text]) => (
            <div key={title} className="flex flex-col gap-2 rounded-md border border-secondary bg-footer p-6">
              <Icon size={22} aria-hidden className="text-accent" />
              <h3 className="text-title text-white">{title}</h3>
              <p className="text-body-sm">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CtaBand({ title = 'Not sure where to start? Talk to us.', text = 'Tell us about your course and what you find difficult. A person on our team will reply.' }) {
  return (
    <section className="section border-t border-outline bg-tinted">
      <div className="container-page flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
        <div className="flex max-w-2xl flex-col gap-2"><h2 className="h-section">{title}</h2><p>{text}</p></div>
        <ButtonLink href="/contact" arrow className="shrink-0">Talk to Our Team</ButtonLink>
      </div>
    </section>
  );
}
