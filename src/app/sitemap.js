import { site } from '@/config/site';
import { hasRealTutors } from '@/content/tutors';
import { getArticles } from '@/lib/articles';
import { sitemapBaseUrl } from '@/lib/site-url';

export default function sitemap() {
  const base = sitemapBaseUrl({ nodeEnv: process.env.NODE_ENV, siteUrl: site.url });
  if (!base) return [];
  const pages = ['', '/services', '/how-it-works', '/about', ...(hasRealTutors ? ['/tutors'] : []), '/pricing', '/faqs', '/contact', '/articles', '/academic-integrity', '/privacy', '/terms'];
  return [
    ...pages.map((path) => ({ url: `${base}${path}` })),
    ...getArticles().map((a) => ({ url: `${base}/articles/${a.slug}`, lastModified: a.updated || a.date })),
  ];
}
