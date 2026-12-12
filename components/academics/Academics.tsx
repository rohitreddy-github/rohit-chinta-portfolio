import { useLocale, useTranslations } from 'next-intl';
import { academics } from '@/content';
import { Tag } from '@/components/ui/HudChip';
import { Section } from '@/components/ui/Section';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Todo } from '@/components/ui/Todo';

export function Academics() {
  const locale = useLocale() as 'en' | 'de';
  const t = useTranslations('Academics');
  const ts = useTranslations('Stage');

  return (
    <Section id="academics" labelledBy="academics-title">
      <SectionHeader
        id="academics-title"
        stage={6}
        stageLabel={ts('label')}
        title={ts('academics.title')}
        comment={ts('academics.comment')}
      />
      <div className="grid-12 gap-y-12">
        <div className="col-span-12 lg:col-span-7" data-reveal>
          <h3 className="text-hud text-muted mb-4">{t('degrees')}</h3>
          <ol className="divide-line border-line divide-y border-y">
            {academics.degrees.map((d, i) => (
              <li key={d.institution} className="grid grid-cols-[1fr_auto] gap-x-6 gap-y-1 py-5">
                <div>
                  <p className="font-display text-xl leading-tight font-semibold">
                    {d.title[locale]}
                  </p>
                  <p className="text-muted mt-1">
                    {d.institution}
                    {d.board ? ` · ${d.board}` : ''}
                  </p>
                  <p className="text-muted mt-1 font-mono text-xs">{d.period[locale]}</p>
                  {d.todo ? <Todo>{d.todo}</Todo> : null}
                </div>
                <p
                  className={
                    i === 0
                      ? 'text-numeral text-accent-ink text-right'
                      : 'font-display text-right text-3xl font-bold'
                  }
                >
                  {d.grade[locale]}
                </p>
              </li>
            ))}
          </ol>
        </div>

        <div className="col-span-12 lg:col-span-4 lg:col-start-9" data-reveal>
          <h3 className="text-hud text-muted mb-4">{t('scores')}</h3>
          <ul className="grid grid-cols-3 gap-2 lg:grid-cols-1">
            {academics.scores.map((s) => (
              <li key={s.label} className="border-yellow bg-raised border-2 p-3">
                <span className="text-hud text-muted block">{s.label}</span>
                <span className="font-display text-accent-ink block text-4xl leading-none font-bold">
                  {s.value}
                </span>
                {s.sub ? (
                  <span className="text-muted mt-1 block font-mono text-xs">{s.sub[locale]}</span>
                ) : null}
              </li>
            ))}
          </ul>
          <h3 className="text-hud text-muted mt-8 mb-3">{t('languages')}</h3>
          <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
            {academics.languages.map((l) => (
              <div key={l.name.en} className="contents">
                <dt className="font-medium">{l.name[locale]}</dt>
                <dd className="text-muted">{l.level[locale]}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="col-span-12" data-reveal>
          <h3 className="text-hud text-muted mb-4">{t('coursework')}</h3>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {academics.coursework.map((g) => (
              <div key={g.group.en}>
                <h4 className="font-display mb-2 text-lg font-semibold">{g.group[locale]}</h4>
                <ul className="flex flex-wrap gap-1.5">
                  {g.items.map((c) => (
                    <li key={c}>
                      <Tag>{c}</Tag>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
