import createMiddleware from 'next-intl/middleware';
import { NextResponse, type NextRequest } from 'next/server';
import { routing } from '@/i18n/routing';
import { SESSION_COOKIE, verifySessionToken } from '@/lib/session';

const intl = createMiddleware(routing);

export default async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // /admin guard (optimistic; pages and actions verify the session again server-side)
  if (pathname === '/admin' || pathname.startsWith('/admin/')) {
    const res =
      pathname === '/admin/login' ||
      (await verifySessionToken(request.cookies.get(SESSION_COOKIE)?.value))
        ? NextResponse.next()
        : NextResponse.redirect(new URL('/admin/login', request.url));
    res.headers.set('X-Robots-Tag', 'noindex, nofollow');
    return res;
  }

  return intl(request);
}

export const config = {
  // Everything except API routes, Next internals and files with an extension.
  matcher: ['/((?!api|_next|_vercel|.*\..*).*)'],
};
