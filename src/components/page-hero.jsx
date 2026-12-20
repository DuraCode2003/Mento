import Link from 'next/link';
import { breadcrumbSchema } from '@/lib/seo';
import { JsonLd } from './ui';

/** Opening section of every inner page. `trail` lists the pages after Home. */
export default function PageHero({ eyebrow, title, intro, trail, children }) {
  const items = [{ href: '/', label: 'Home' }, ...trail];
  return (
    <section className="border-b border-outline py-10 lg:py-16">
      <JsonLd data={breadcrumbSchema(items)} />
      <div className="container-page flex flex-col gap-6">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap gap-x-2 text-body-sm">
            {items.map(({ href, label }, i) => (
              <li key={href} className="flex gap-2">
                {i > 0 && <span aria-hidden>/</span>}
                {i === items.length - 1 ? <span aria-current="page">{label}</span> : <Link href={href} className="underline underline-offset-4 hover:text-primary">{label}</Link>}
              </li>
            ))}
          </ol>
        </nav>
        <div className="flex max-w-3xl flex-col gap-4">
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="font-display text-display-sm text-balance text-ink lg:text-display">{title}</h1>
          {intro && <p className="max-w-2xl text-pretty lg:text-body-lg">{intro}</p>}
          {children}
        </div>
      </div>
    </section>
  );
}
