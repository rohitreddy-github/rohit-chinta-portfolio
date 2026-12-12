import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

export default function NotFound() {
  const t = useTranslations('NotFound');
  return (
    <main
      id="main"
      className="wrap flex min-h-[70vh] flex-col items-start justify-center gap-6 py-24"
    >
      <p className="text-hud text-accent-ink">ERR 404</p>
      <h1 className="text-h2">{t('title')}</h1>
      <p className="text-muted max-w-prose">{t('body')}</p>
      <Link href="/" className="btn btn-primary">
        {t('home')}
      </Link>
    </main>
  );
}
