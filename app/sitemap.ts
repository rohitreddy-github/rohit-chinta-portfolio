import type { MetadataRoute } from 'next';
import { research } from '@/content';
import { routing } from '@/i18n/routing';
import { SITE_URL } from '@/lib/site';

const PATHS = ['', '/cv', '/privacy', ...research.map((r) => `/research/${r.slug}`)];

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.flatMap((p) =>
    routing.locales.map((locale) => ({
      url: `${SITE_URL}/${locale}${p}`,
      changeFrequency: 'monthly' as const,
      priority: p === '' ? 1 : 0.6,
      alternates: {
        languages: Object.fromEntries(routing.locales.map((l) => [l, `${SITE_URL}/${l}${p}`])),
      },
    })),
  );
}
