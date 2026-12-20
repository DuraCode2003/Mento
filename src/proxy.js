import { createServerClient } from '@supabase/ssr';
import { NextResponse } from 'next/server';
import { cookieOptions, env } from '@/lib/supabase/config';

// Keeps the staff session fresh and sends signed-out visitors to the login page.
// Every admin page, action and export also checks access itself (see src/lib/admin.js).
export async function proxy(request) {
  let response = NextResponse.next({ request });
  let user = null;
  if (env.url && env.publishableKey) {
    const supabase = createServerClient(env.url, env.publishableKey, {
      cookieOptions,
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll: (list) => {
          list.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({ request });
          list.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
        },
      },
    });
    ({ data: { user } } = await supabase.auth.getUser());
  }
  if (!user && request.nextUrl.pathname !== '/admin/login') {
    const redirect = NextResponse.redirect(new URL('/admin/login', request.url));
    response.cookies.getAll().forEach((c) => redirect.cookies.set(c));
    return redirect;
  }
  response.headers.set('Cache-Control', 'private, no-store');
  return response;
}

export const config = { matcher: ['/admin', '/admin/:path*'] };
