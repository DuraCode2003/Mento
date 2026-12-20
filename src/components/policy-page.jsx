import PageHero from './page-hero';

export default function PolicyPage({ title, intro, path, draft, children }) {
  return (
    <>
      <PageHero eyebrow="Policies" title={title} intro={intro} trail={[{ href: path, label: title }]} />
      <div className="bg-card py-10 lg:py-16">
        <div className="container-page">
          <div className="prose-mento max-w-[68ch] text-body-md">
            {draft && <p className="rounded-base border border-accent bg-surface p-4 text-body-sm"><strong>Draft for legal review.</strong> Details in [square brackets] must be completed by the business before launch.</p>}
            {children}
          </div>
        </div>
      </div>
    </>
  );
}
