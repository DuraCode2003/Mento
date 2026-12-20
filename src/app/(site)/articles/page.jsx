import Link from 'next/link';
import PageHero from '@/components/page-hero';
import { CtaBand } from '@/components/sections';
import { formatDate, getArticles } from '@/lib/articles';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Study Skills Articles for University Students',
  description: 'Free guides to Australian rubrics, APA 7 referencing, research methods, critical thinking, exam preparation and managing university deadlines.',
  path: '/articles',
});

export default function ArticlesPage() {
  return (
    <>
      <PageHero eyebrow="Articles" title="Guides for studying in Australia" trail={[{ href: '/articles', label: 'Articles' }]} intro="Free, practical reading on the academic skills Australian universities expect." />
      <section className="section bg-card">
        <ul className="container-page grid gap-x-10 md:grid-cols-2">
          {getArticles().map((a) => (
            <li key={a.slug} className="flex flex-col gap-2 border-t border-outline py-8">
              <span className="text-label-sm uppercase tracking-wider text-secondary">{a.category}</span>
              <h2 className="font-display text-headline-sm text-balance text-ink"><Link href={`/articles/${a.slug}`} className="hover:text-secondary hover:underline">{a.title}</Link></h2>
              <p>{a.description}</p>
              <p className="text-body-sm"><time dateTime={a.date}>{formatDate(a.date)}</time>, {a.minutes} minute read</p>
            </li>
          ))}
        </ul>
      </section>
      <CtaBand title="Want to talk an idea through?" text="Our tutors teach these skills one-to-one, online, in Sinhala or English where available." />
    </>
  );
}
