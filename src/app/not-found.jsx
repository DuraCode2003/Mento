import SiteFooter from '@/components/site-footer';
import SiteHeader from '@/components/site-header';
import { ButtonLink } from '@/components/ui';

export const metadata = { title: 'Page not found', robots: { index: false } };

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="container-page flex min-h-[55vh] flex-col items-start justify-center gap-4 py-16">
        <h1 className="font-display text-display-sm text-ink lg:text-display">We could not find that page</h1>
        <p>The link may be old, or the address may have a small mistake in it.</p>
        <div className="flex flex-wrap gap-4 pt-2"><ButtonLink href="/">Go to the Homepage</ButtonLink><ButtonLink href="/contact" variant="secondary">Contact Mento</ButtonLink></div>
      </main>
      <SiteFooter />
    </>
  );
}
