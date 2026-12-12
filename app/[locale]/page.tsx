import { getTranslations } from 'next-intl/server';
import { resolveLocale } from '@/lib/locale';

export default async function Home({ params }: PageProps<'/[locale]'>) {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: 'Meta' });
  return <main className="wrap py-20 font-mono">{t('title')}</main>;
}
