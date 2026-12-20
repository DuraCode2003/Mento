import PageHero from '@/components/page-hero';
import { CheckList, CtaBand, IntegritySection } from '@/components/sections';
import { JsonLd } from '@/components/ui';
import { services } from '@/content/services';
import { pageMetadata, servicesSchema } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Online Tutoring and Academic Skills Services',
  description: 'Subject tutoring, research methodology, academic writing skills, referencing, critical thinking and exam preparation for Sri Lankan students in Australia.',
  path: '/services',
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={servicesSchema(services)} />
      <PageHero eyebrow="Our Services" title="Teaching that strengthens independent learning" trail={[{ href: '/services', label: 'Services' }]}
        intro="Every service is live, one-to-one teaching. You leave with knowledge and skills you can use on your own, in this unit and the next." />
      <section className="section bg-card">
        <div className="container-page grid gap-10 lg:grid-cols-12">
          <nav aria-label="Services on this page" className="lg:col-span-3">
            <ul className="flex flex-wrap gap-x-5 gap-y-1 lg:sticky lg:top-28 lg:flex-col">
              {services.map((s) => <li key={s.slug}><a href={`#${s.slug}`} className="inline-block py-1.5 text-label-lg text-body hover:text-secondary hover:underline">{s.title}</a></li>)}
            </ul>
          </nav>
          <div className="divide-y divide-outline lg:col-span-9">
            {services.map(({ slug, title, icon: Icon, summary, detail, learn }) => (
              <section key={slug} id={slug} aria-labelledby={`${slug}-title`} className="grid gap-6 py-10 first:pt-0 last:pb-0 md:grid-cols-2 md:gap-10">
                <div className="flex flex-col gap-3">
                  <Icon size={26} aria-hidden className="text-secondary" />
                  <h2 id={`${slug}-title`} className="font-display text-headline-md text-balance text-ink">{title}</h2>
                  <p>{summary}</p>
                  <p>{detail}</p>
                </div>
                <div className="self-start rounded-md bg-surface p-6">
                  <h3 className="mb-4 text-title text-ink">What you learn</h3>
                  <CheckList items={learn.map((l) => [l])} />
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>
      <IntegritySection />
      <CtaBand title="Which kind of support suits you?" />
    </>
  );
}
