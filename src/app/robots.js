import { site } from '@/config/site';

export default function robots() {
  // site.indexable is true only when ALLOW_INDEXING=true and NEXT_PUBLIC_SITE_URL is a public https origin.
  if (!site.indexable) return { rules: { userAgent: '*', disallow: '/' } };
  return { rules: { userAgent: '*', allow: '/', disallow: '/admin' }, sitemap: `${site.url}/sitemap.xml` };
}
