import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageHero from '@/components/page-hero';
import { CtaBand } from '@/components/sections';
import { JsonLd } from '@/components/ui';
import { formatDate, getArticle, getArticles, renderArticle } from '@/lib/articles';
import { articleSchema, pageMetadata } from '@/lib/seo';

export const dynamicParams = false;
export const generateStaticParams = () => getArticles().map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }) {
  const a = getArticle((await params).slug);
  return a ? pageMetadata({ title: a.title, description: a.description, path: `/articles/${a.slug}`, type: 'article', publishedTime: a.date, modifiedTime: a.updated || a.date }) : {};
}

export default async function ArticlePage({ params }) {
  const article = getArticle((await params).slug);
  if (!article) notFound();
  const all = getArticles();
  const related = [...all.filter((a) => a.category === article.category), ...all].filter((a, i, l) => a.slug !== article.slug && l.indexOf(a) === i).slice(0, 3);
  return (
    <>
      <JsonLd data={articleSchema(article)} />
      <article>
        <PageHero eyebrow={article.category} title={article.title} intro={article.description} trail={[{ href: '/articles', label: 'Articles' }, { href: `/articles/${article.slug}`, label: article.title }]}>
          <p className="text-body-sm">By the Mento team. <time dateTime={article.date}>{formatDate(article.date)}</time>, {article.minutes} minute read</p>
        </PageHero>
        <div className="bg-card py-10 lg:py-16"><div className="container-page"><div className="prose-mento max-w-[68ch]" dangerouslySetInnerHTML={{ __html: renderArticle(article) }} /></div></div>
      </article>
      <section className="section border-t border-outline">
        <div className="container-page flex flex-col gap-6">
          <h2 className="h-section">Keep reading</h2>
          <ul className="grid gap-6 md:grid-cols-3">
            {related.map((a) => <li key={a.slug} className="flex flex-col gap-2 border-t-2 border-tertiary pt-4"><Link href={`/articles/${a.slug}`} className="text-title-lg text-ink hover:text-secondary hover:underline">{a.title}</Link><p className="text-body-sm">{a.description}</p></li>)}
          </ul>
        </div>
      </section>
      <CtaBand title="Want to talk an idea through?" text="Our tutors teach these skills one-to-one, online, in Sinhala or English where available." />
    </>
  );
}
