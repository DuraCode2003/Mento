import { indexingAllowed } from '../lib/site-url';

// Public business configuration. Contact values come from the environment so that
// nothing here can be mistaken for a confirmed business detail.
const clean = (v) => (v || '').trim();
const siteUrl = (clean(process.env.NEXT_PUBLIC_SITE_URL) || 'http://localhost:3000').replace(/\/+$/, '');

export const site = {
  name: 'Mento',
  legalLine: 'Mento Academic Tutoring & Learning Support',
  url: siteUrl,
  description:
    'Personalised one-to-one academic tutoring and learning support from Sri Lankan tutors, online, for Sri Lankan students studying in Australia.',
  // Search engines stay blocked unless ALLOW_INDEXING=true AND the site URL is a public https origin.
  indexable: indexingAllowed({ allowIndexing: process.env.ALLOW_INDEXING, siteUrl }),
  gaId: clean(process.env.NEXT_PUBLIC_GA_ID),
};

const digits = clean(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER).replace(/\D/g, '');
const email = clean(process.env.NEXT_PUBLIC_CONTACT_EMAIL);

export const contact = {
  whatsapp: digits ? { label: `+${digits}`, href: `https://wa.me/${digits}` } : null,
  email: email ? { label: email, href: `mailto:${email}` } : null,
  social: [
    ['Instagram', clean(process.env.NEXT_PUBLIC_INSTAGRAM_URL)],
    ['Facebook', clean(process.env.NEXT_PUBLIC_FACEBOOK_URL)],
    ['TikTok', clean(process.env.NEXT_PUBLIC_TIKTOK_URL)],
  ].filter(([, href]) => href.startsWith('https://')),
};

// Introductory session. Leave duration and inclusions as they are until the business
// confirms them; the site then says they are confirmed during the consultation.
export const pricing = {
  currency: 'AUD',
  amount: 55,
  durationMinutes: null, // for example 60
  inclusions: [], // for example ['One live online session', 'A short written summary of what was covered']
};

export const navigation = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/how-it-works', label: 'How It Works' },
  { href: '/about', label: 'About Us' },
  { href: '/tutors', label: 'Our Tutors' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/contact', label: 'Contact Us' },
];
