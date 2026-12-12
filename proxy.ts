import createMiddleware from 'next-intl/middleware';
import type { NextRequest } from 'next/server';
import { routing } from '@/i18n/routing';

const intl = createMiddleware(routing);

export default function proxy(request: NextRequest) {
  return intl(request);
}

export const config = {
  // Everything except API routes, the admin area, Next internals and files with an extension.
  matcher: ['/((?!api|admin|_next|_vercel|.*\..*).*)'],
};
