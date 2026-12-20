import Analytics from '@/components/analytics';
import AttributionCapture from '@/components/attribution-capture';
import SiteFooter from '@/components/site-footer';
import SiteHeader from '@/components/site-header';
import { site } from '@/config/site';

export default function SiteLayout({ children }) {
  return (
    <>
      <a href="#main" className="sr-only z-50 bg-card p-4 focus:not-sr-only focus:absolute">Skip to main content</a>
      <AttributionCapture />
      <SiteHeader />
      <main id="main">{children}</main>
      <SiteFooter />
      <Analytics gaId={site.gaId} />
    </>
  );
}
