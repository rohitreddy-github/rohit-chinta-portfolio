import { useLocale, useTranslations } from 'next-intl';
import { CV_PATH, SECTIONS } from '@/content';
import { Monogram } from '@/components/ui/Monogram';
import { ThemeToggle } from '@/components/theme/ThemeToggle';
import { LangToggle } from './LangToggle';
import { MobileNav } from './MobileNav';
import { TerminalButton } from './TerminalButton';

export function TopBar() {
  const t = useTranslations('Nav');
  const locale = useLocale();
  const links = SECTIONS.map((s) => ({
    href: `/${locale}#${s.id}`,
    num: String(s.stage).padStart(2, '0'),
    text: t(`sections.${s.id}`),
  }));

  return (
    <header className="border-line bg-bg sticky top-0 z-30 h-11 border-b">
      <a href="#main" className="skip-link">
        {t('skip')}
      </a>
      <div className="wrap flex h-full items-center gap-4">
        <a href={`/${locale}`} className="flex shrink-0 items-center gap-2" aria-label={t('home')}>
          <Monogram size={24} />
          <span className="text-hud text-fg hidden sm:inline">RNRC//OS</span>
        </a>

        <nav
          aria-label={t('primary')}
          className="hidden min-w-0 flex-1 justify-center min-[1480px]:flex"
        >
          <ol className="flex items-center gap-x-4 font-mono text-[0.78rem]">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-muted hover:text-fg whitespace-nowrap">
                  <span className="text-accent-ink">{l.num}</span> {l.text}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="ml-auto flex items-center gap-2 min-[1480px]:ml-0">
          <a
            href={CV_PATH}
            download
            data-track="cv_download"
            className="btn btn-ghost hidden h-9 px-2 sm:inline-flex"
            aria-label={t('downloadCvLong')}
          >
            ↓ {t('downloadCv')}
          </a>
          <LangToggle />
          <ThemeToggle label={t('toggleTheme')} />
          <TerminalButton label={t('openTerminal')} short={t('terminalShort')} />
          <MobileNav label={t('menu')} links={links} />
        </div>
      </div>
    </header>
  );
}
