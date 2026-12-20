import { DM_Serif_Display, Manrope, Noto_Sans_Sinhala } from 'next/font/google';
import { site } from '@/config/site';
import './globals.css';

const serif = DM_Serif_Display({ weight: '400', subsets: ['latin'], variable: '--font-dm-serif' });
const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope' });
const sinhala = Noto_Sans_Sinhala({ subsets: ['sinhala'], variable: '--font-sinhala', preload: false });

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: 'Mento | Academic Tutoring for Sri Lankan Students in Australia', template: '%s | Mento' },
  description: site.description,
  robots: site.indexable ? undefined : { index: false, follow: false },
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION || undefined },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-AU" className={`${serif.variable} ${manrope.variable} ${sinhala.variable}`} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
