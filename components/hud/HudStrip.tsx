import { useLocale, useTranslations } from 'next-intl';
import { profile } from '@/content';

export function HudStrip() {
  const locale = useLocale() as 'en' | 'de';
  const t = useTranslations('Hero');
  return (
    <div className="border-line bg-raised border-y">
      <ul
        aria-label={t('hudLabel')}
        className="wrap text-hud text-fg flex flex-wrap items-center gap-x-4 gap-y-2 py-3"
      >
        {profile.hud.map((h, i) => (
          <li
            key={h.key}
            className="max-sm:border-line flex items-center gap-4 max-sm:border-l max-sm:pl-2"
          >
            {i > 0 ? (
              <span aria-hidden="true" className="text-muted hidden sm:inline">
                ·
              </span>
            ) : null}
            <span className={h.key === 'status' ? 'text-accent-ink' : undefined}>
              {h.label[locale]}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
