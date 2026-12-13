import { useLocale, useTranslations } from 'next-intl';
import { about, APS_PATH, CV_PATH, profile } from '@/content';
import { Button } from '@/components/ui/Button';
import { Prompt } from '@/components/ui/TerminalWindow';
import { TerminalLink } from '@/components/site/TerminalButton';
import { DecodeText } from './DecodeText';
import { Portrait } from './Portrait';

export function Hero() {
  const locale = useLocale() as 'en' | 'de';
  const t = useTranslations('Hero');
  const [first, ...rest] = profile.name.split(' ');
  const line1 = [first, rest[0]].join(' ');
  const line2 = rest.slice(1).join(' ');

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div className="scanlines" aria-hidden="true" />
      <div className="wrap grid-12 relative pt-14 pb-16 md:pt-24 md:pb-24">
        <div className="col-span-12 space-y-6 md:col-span-8">
          <div className="text-muted font-mono text-sm">
            <Prompt cmd={t('whoami')} />
          </div>

          <h1 id="hero-title" className="text-display">
            <span className="sr-only">{profile.name}</span>
            <DecodeText text={line1} className="block" />
            <DecodeText text={line2} className="text-yellow block" />
          </h1>

          <p className="text-accent-ink font-mono text-sm">{profile.tagline[locale]}</p>

          <p className="max-w-[40ch] text-xl leading-snug md:text-2xl">{about.heroSub[locale]}</p>
        </div>

        {/* photo: beside the intro from md up, below it on phones */}
        <div className="col-span-12 w-full max-w-[180px] md:col-span-4 md:max-w-[290px] md:self-center md:justify-self-end">
          <Portrait alt={about.photoAlt[locale]} caption={about.photoCaption[locale]} />
        </div>

        {/* availability banner */}
        <p className="border-orange bg-raised col-span-12 flex flex-wrap items-start gap-3 border-l-4 px-4 py-3 md:col-span-9">
          <span className="chip chip-orange">{t('statusLabel')}</span>
          <span className="min-w-0 flex-1">{profile.status[locale]}</span>
        </p>

        <div className="col-span-12 flex flex-wrap items-center gap-4 pt-2">
          <Button href={CV_PATH} download data-track="cv_download">
            ↓ {t('ctaCv')}
          </Button>
          <Button href={APS_PATH} download data-track="aps_download" variant="secondary">
            ↓ {t('ctaAps')}
          </Button>
          <Button href="#research" variant="secondary">
            {t('ctaResearch')}
          </Button>
          <Button href="#contact" variant="secondary">
            {t('ctaContact')}
          </Button>
          <TerminalLink href="#about" className="btn btn-ghost font-pixel uppercase">
            <span className="cursor">{t('pressStart')} ▸</span>
          </TerminalLink>
        </div>
      </div>
    </section>
  );
}
