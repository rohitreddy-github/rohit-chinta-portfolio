import { useLocale, useTranslations } from 'next-intl';
import { extracurriculars } from '@/content';
import { Card } from '@/components/ui/Card';
import { Section } from '@/components/ui/Section';
import { SectionHeader } from '@/components/ui/SectionHeader';

export function Extracurriculars() {
  const locale = useLocale() as 'en' | 'de';
  const ts = useTranslations('Stage');

  return (
    <Section id="extracurriculars" labelledBy="extracurriculars-title">
      <SectionHeader
        id="extracurriculars-title"
        stage={5}
        stageLabel={ts('label')}
        title={ts('extracurriculars.title')}
        comment={ts('extracurriculars.comment')}
      />
      <ul className="grid gap-4 md:grid-cols-3" data-reveal>
        {extracurriculars.map((e) => (
          <li key={e.id} className="flex">
            <Card className="flex w-full flex-col p-5">
              <p className="text-muted font-mono text-xs">{e.date[locale]}</p>
              <h3 className="font-display mt-2 text-xl leading-tight font-semibold">
                {e.title[locale]}
              </h3>
              {e.org ? <p className="text-muted mt-1 text-sm">{e.org[locale]}</p> : null}
              <p className="mt-3 text-sm">{e.description[locale]}</p>
            </Card>
          </li>
        ))}
      </ul>
    </Section>
  );
}
