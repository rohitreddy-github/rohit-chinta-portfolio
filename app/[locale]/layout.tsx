import type { Metadata, Viewport } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations } from 'next-intl/server';
import '../globals.css';
import { routing } from '@/i18n/routing';
import { fontVariables } from '@/lib/fonts';
import { resolveLocale } from '@/lib/locale';
import { alternatesFor, metadataBase } from '@/lib/seo';
import { profile } from '@/content';
import { ThemeScript } from '@/components/theme/ThemeScript';
import { Terminal } from '@/components/terminal/Terminal';
import { contactTokens } from '@/lib/site';
import { PageAnalytics } from '@/components/site/Analytics';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LayoutProps<'/[locale]'>): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: 'Meta' });
  return {
    metadataBase,
    title: { default: t('title'), template: `%s · ${profile.name}` },
    description: t('description'),
    applicationName: 'RNRC//OS',
    authors: [{ name: profile.name, url: profile.github }],
    alternates: alternatesFor(locale),
    openGraph: {
      type: 'profile',
      siteName: 'RNRC//OS',
      title: t('title'),
      description: t('description'),
      locale: locale === 'de' ? 'de_DE' : 'en_US',
      alternateLocale: locale === 'de' ? ['en_US'] : ['de_DE'],
    },
    twitter: { card: 'summary_large_image', title: t('title'), description: t('description') },
    formatDetection: { telephone: false, email: false, address: false },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#0b0b0a' },
    { media: '(prefers-color-scheme: light)', color: '#f3efe4' },
  ],
  colorScheme: 'dark light',
};

export default async function LocaleLayout({ children, params }: LayoutProps<'/[locale]'>) {
  const locale = await resolveLocale(params);
  // Only the namespaces used by client components are sent to the browser.
  const all = await getMessages();
  const messages = { Nav: all.Nav, Contact: all.Contact, Terminal: all.Terminal };

  return (
    <html lang={locale} data-theme="dark" className={fontVariables} suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body>
        <NextIntlClientProvider messages={messages}>
          {children}
          <Terminal emailToken={contactTokens().email} />
          <PageAnalytics />
        </NextIntlClientProvider>
        {/* Only on Vercel (the scripts are served from /_vercel/*); enable both in the Vercel dashboard. */}
        {process.env.VERCEL === '1' ? (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        ) : null}
      </body>
    </html>
  );
}
