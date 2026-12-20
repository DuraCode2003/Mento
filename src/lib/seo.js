import { site } from '@/config/site';

export function pageMetadata({ title, description, path, image = '/images/og-default.jpg', type = 'website', noindex = false, ...extra }) {
  return {
    title,
    description,
    alternates: { canonical: path },
    ...(noindex && { robots: { index: false, follow: true } }),
    openGraph: { title, description, url: path, siteName: site.name, locale: 'en_AU', type, images: [{ url: image, width: 1200, height: 630, alt: 'Mento academic tutoring and learning support' }], ...extra },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}

const abs = (path) => `${site.url}${path}`;

export const organizationSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': abs('/#organization'),
  name: site.name,
  url: site.url,
  logo: abs('/images/mento-logo.png'),
  description: site.description,
  areaServed: { '@type': 'Country', name: 'Australia' },
});

export const breadcrumbSchema = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, i) => ({ '@type': 'ListItem', position: i + 1, name: item.label, item: abs(item.href) })),
});

export const faqSchema = (faqs) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
});

export const servicesSchema = (services) => ({
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  itemListElement: services.map((s, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item: { '@type': 'Service', name: s.title, description: s.summary, url: abs(`/services#${s.slug}`), provider: { '@id': abs('/#organization') }, areaServed: 'Australia' },
  })),
});

export const articleSchema = (a) => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: a.title,
  description: a.description,
  datePublished: a.date,
  dateModified: a.updated || a.date,
  image: abs('/images/og-default.jpg'),
  mainEntityOfPage: abs(`/articles/${a.slug}`),
  author: { '@id': abs('/#organization') },
  publisher: { '@type': 'Organization', '@id': abs('/#organization'), name: site.name, logo: { '@type': 'ImageObject', url: abs('/images/mento-logo.png') } },
});
