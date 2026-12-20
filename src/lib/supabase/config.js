export const env = {
  url: process.env.SUPABASE_URL,
  publishableKey: process.env.SUPABASE_PUBLISHABLE_KEY,
  // Server-only. Never prefix this with NEXT_PUBLIC_, and never import it from a client component.
  secretKey: process.env.SUPABASE_SECRET_KEY,
};

// The browser never talks to Supabase directly, so scripts do not need to read the session.
// SameSite=Strict keeps the staff cookie off cross-site navigations, including CSV export links.
export const cookieOptions = {
  path: '/',
  httpOnly: true,
  sameSite: 'strict',
  secure: process.env.NODE_ENV === 'production' && !process.env.NEXT_PUBLIC_SITE_URL?.startsWith('http://localhost'),
  maxAge: 60 * 60 * 12, // signed out after 12 hours without activity
};
