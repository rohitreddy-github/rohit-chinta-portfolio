import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['en', 'de'],
  defaultLocale: 'en',
  localePrefix: 'always',
  // `/` is redirected using the Accept-Language header. No NEXT_LOCALE cookie: the
  // public site promises "no cookies" on the privacy page.
  localeDetection: true,
  localeCookie: false,
});

export type AppLocale = (typeof routing.locales)[number];
