import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { profile } from '@/content';
import { ContactReveal } from '@/components/contact/Reveal';
import { Footer } from '@/components/site/Footer';
import { TopBar } from '@/components/site/TopBar';
import { resolveLocale } from '@/lib/locale';
import { alternatesFor } from '@/lib/seo';
import { contactTokens } from '@/lib/site';

export async function generateMetadata({
  params,
}: PageProps<'/[locale]/privacy'>): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: 'Privacy' });
  return { title: t('title'), alternates: alternatesFor(locale, '/privacy') };
}

const BLOCKS = ['cookies', 'log', 'vercel', 'contact', 'retention', 'rights'] as const;

export default async function PrivacyPage({ params }: PageProps<'/[locale]/privacy'>) {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: 'Privacy' });
  const tc = await getTranslations({ locale, namespace: 'Contact' });
  const tokens = contactTokens();

  return (
    <>
      <TopBar />
      <main id="main" className="wrap max-w-[52rem] py-16 md:py-24">
        <p className="text-muted font-mono text-sm">
          <span className="prompt">rohit@srm-ap:~$</span> cat PRIVACY.md
        </p>
        <h1 className="text-h2 mt-4">{t('title')}</h1>
        <p className="text-muted mt-2 font-mono text-xs">{t('updated')}</p>
        <p className="mt-8 text-lg">{t('intro')}</p>
        {BLOCKS.map((b) => (
          <section key={b} className="mt-10">
            <h2 className="text-h3">{t(`${b}Title`)}</h2>
            <p className="mt-3">{t(b)}</p>
          </section>
        ))}
        <section className="border-line mt-10 border-t pt-6">
          <h2 className="text-hud text-muted">{t('contactLine')}</h2>
          <p className="mt-2">{profile.name}</p>
          <p>{profile.location[locale]}</p>
          <p>
            <ContactReveal token={tokens.email} kind="email" fallback={tc('jsHint')} />
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
