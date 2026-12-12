import type { Metadata } from 'next';
import { routing, type AppLocale } from '@/i18n/routing';
import { SITE_URL } from './site';

/** Canonical + hreflang alternates for a locale-relative path ('' for home, '/cv', …). */
export function alternatesFor(locale: AppLocale, path = ''): Metadata['alternates'] {
  const languages: Record<string, string> = Object.fromEntries(
    routing.locales.map((l) => [l, `/${l}${path}`]),
  );
  languages['x-default'] = `/${routing.defaultLocale}${path}`;
  return { canonical: `/${locale}${path}`, languages };
}

export const metadataBase = new URL(SITE_URL);
