import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { research } from '@/content';
import { routing } from '@/i18n/routing';
import { ResearchCard } from '@/components/research/ResearchCard';
import { Footer } from '@/components/site/Footer';
import { TopBar } from '@/components/site/TopBar';
import { RevealObserver } from '@/components/ui/Reveal';
import { resolveLocale } from '@/lib/locale';
import { alternatesFor } from '@/lib/seo';

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => research.map((r) => ({ locale, slug: r.slug })));
}
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: PageProps<'/[locale]/research/[slug]'>): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const { slug } = await params;
  const item = research.find((r) => r.slug === slug);
  if (!item) return {};
  return {
    title: item.shortTitle,
    description: item.title[locale],
    alternates: alternatesFor(locale, `/research/${slug}`),
  };
}

export default async function ResearchDetail({ params }: PageProps<'/[locale]/research/[slug]'>) {
  const locale = await resolveLocale(params);
  const { slug } = await params;
  const index = research.findIndex((r) => r.slug === slug);
  if (index < 0) notFound();
  const t = await getTranslations({ locale, namespace: 'Research' });

  return (
    <>
      <TopBar />
      <main id="main" className="wrap py-16 md:py-20">
        <p className="mb-8 font-mono text-sm">
          <a href={`/${locale}#research`} className="link">
            ← {t('back')}
          </a>
          <span className="text-muted"> · ~/research/{slug}</span>
        </p>
        <div data-reveal>
          <ResearchCard item={research[index]} index={index} />
        </div>
      </main>
      <Footer />
      <RevealObserver />
    </>
  );
}
