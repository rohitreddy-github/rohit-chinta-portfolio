'use client';

import type { MouseEvent } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { usePathname } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { SECTIONS } from '@/content';
import { cn } from '@/components/ui/cn';

/** Section currently at the top of the viewport (so a language switch keeps your place). */
function currentSection(): string | null {
  let current: string | null = null;
  for (const s of SECTIONS) {
    const el = document.getElementById(s.id);
    if (el && el.getBoundingClientRect().top <= 120) current = s.id;
  }
  return current;
}

export function LangToggle() {
  const locale = useLocale();
  const pathname = usePathname();
  const t = useTranslations('Nav');
  const path = pathname === '/' ? '' : pathname;

  function onClick(e: MouseEvent<HTMLAnchorElement>) {
    const section = currentSection();
    if (section) e.currentTarget.href = `${e.currentTarget.pathname}#${section}`;
  }

  return (
    <div role="group" aria-label={t('language')} className="flex items-center font-mono text-xs">
      {routing.locales.map((l, i) => (
        <span key={l} className="flex items-center">
          {i > 0 ? (
            <span className="text-muted px-1" aria-hidden="true">
              |
            </span>
          ) : null}
          {l === locale ? (
            <span aria-current="true" className="text-accent-ink px-1 font-bold">
              {l.toUpperCase()}
            </span>
          ) : (
            <a
              href={`/${l}${path}`}
              hrefLang={l}
              lang={l}
              onClick={onClick}
              aria-label={t('switchTo', { lang: l === 'de' ? 'Deutsch' : 'English' })}
              className={cn('text-muted hover:text-fg px-1')}
            >
              {l.toUpperCase()}
            </a>
          )}
        </span>
      ))}
    </div>
  );
}
