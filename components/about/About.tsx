import { useLocale, useTranslations } from 'next-intl';
import { about, profile } from '@/content';
import { RichText } from '@/components/ui/RichText';
import { Section } from '@/components/ui/Section';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Prompt, TerminalWindow } from '@/components/ui/TerminalWindow';
import { Portrait } from './Portrait';

export function About() {
  const locale = useLocale() as 'en' | 'de';
  const t = useTranslations('About');
  const ts = useTranslations('Stage');

  return (
    <Section id="about" labelledBy="about-title">
      <SectionHeader
        id="about-title"
        stage={1}
        stageLabel={ts('label')}
        title={ts('about.title')}
        comment={ts('about.comment')}
      />
      <div className="grid-12">
        <div className="col-span-12 space-y-5 text-lg md:col-span-7" data-reveal>
          {about.about.map((p, i) => (
            <p key={i}>
              <RichText text={p[locale]} />
            </p>
          ))}
          <dl className="border-line grid grid-cols-1 gap-x-6 gap-y-3 border-t pt-5 text-base sm:grid-cols-3">
            <div>
              <dt className="text-hud text-muted">{t('location')}</dt>
              <dd>{profile.location[locale]}</dd>
            </div>
            <div>
              <dt className="text-hud text-muted">{t('university')}</dt>
              <dd>{profile.university}</dd>
            </div>
            <div>
              <dt className="text-hud text-muted">{t('graduation')}</dt>
              <dd>{profile.graduation[locale]}</dd>
            </div>
          </dl>
          <p className="text-base">
            <span className="text-hud text-muted mr-3">{t('hobbies')}</span>
            {about.hobbies[locale]}
          </p>
        </div>

        {/* asymmetric: photo offset to columns 9–12 with a museum-label caption */}
        <div
          className="col-span-10 col-start-2 sm:col-span-6 sm:col-start-4 md:col-span-4 md:col-start-9"
          data-reveal
        >
          <Portrait alt={about.photoAlt[locale]} caption={about.photoCaption[locale]} />
        </div>

        <div
          className="col-span-12 md:col-span-9 md:col-start-2 lg:col-span-8 lg:col-start-3"
          data-reveal
        >
          <TerminalWindow title="cat why_germany.md" className="mt-6">
            <Prompt cmd="cat why_germany.md" />
            <p className="mt-3 font-sans text-base leading-relaxed">{about.whyGermany[locale]}</p>
            <Prompt cursor />
          </TerminalWindow>
        </div>
      </div>
    </Section>
  );
}
