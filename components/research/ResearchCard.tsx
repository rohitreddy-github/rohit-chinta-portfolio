import { Fragment } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { vcciPipeline } from '@/content/research';
import type { ResearchItem } from '@/content';
import { Card } from '@/components/ui/Card';
import { HudChip, Tag } from '@/components/ui/HudChip';
import { RichText } from '@/components/ui/RichText';
import { Todo } from '@/components/ui/Todo';
import { Pipeline } from './Pipeline';
import { PreprintButton } from './PreprintButton';
import { UavIllustration } from './UavIllustration';

const SELF = [
  'Chinta Rohit Nagendra Reddy (first author)',
  'Chinta Rohit Nagendra Reddy',
  'Rohit Reddy Chinta',
];

/** Bolds Rohit's own name in an author list without changing order or roles. */
function People({ text }: { text: string }) {
  const hit = SELF.find((s) => text.includes(s));
  if (!hit) return <>{text}</>;
  const [a, b] = text.split(hit);
  return (
    <>
      {a}
      <strong className="text-fg font-medium">{hit}</strong>
      {b}
    </>
  );
}

const TONE = {
  submitted: 'solid',
  manuscript: 'accent',
  ongoing: 'orange',
  published: 'solid',
} as const;

export function ResearchCard({ item, index }: { item: ResearchItem; index: number }) {
  const locale = useLocale() as 'en' | 'de';
  const t = useTranslations('Research');

  return (
    <Card
      label={item.code}
      className="grid-12 p-5 md:p-8"
      as="article"
      id={`research-${index + 1}`}
    >
      <div className="col-span-12 lg:col-span-7">
        <div className="flex flex-wrap items-center gap-2">
          <HudChip tone={TONE[item.status]}>{item.statusLabel[locale]}</HudChip>
          {item.subLabel ? <HudChip tone="muted">{item.subLabel[locale]}</HudChip> : null}
        </div>
        {item.todos
          .filter((x) => x.includes('status'))
          .map((x) => (
            <Todo key={x}>{x}</Todo>
          ))}

        <h3 className="text-h3 mt-4">
          <a href={`/${locale}/research/${item.slug}`} className="hover:text-accent-ink">
            {item.title[locale]}
          </a>
        </h3>

        <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
          <dt className="text-hud text-muted pt-0.5">{t('role')}</dt>
          <dd>{item.role[locale]}</dd>
          <dt className="text-hud text-muted pt-0.5">{t('authors')}</dt>
          <dd className="text-muted">
            <People text={item.people} />
          </dd>
          {item.mentor ? (
            <>
              <dt className="text-hud text-muted pt-0.5">{t('mentor')}</dt>
              <dd className="text-muted">{item.mentor}</dd>
            </>
          ) : null}
        </dl>

        <h4 className="text-hud text-muted mt-6">{t('abstract')}</h4>
        <p className="mt-2">
          <RichText text={item.summary[locale]} />
        </p>

        <h4 className="text-hud text-muted mt-6">{t('contribution')}</h4>
        <ul className="mt-2 space-y-2">
          {item.bullets.map((b, i) => (
            <li key={i} className="flex gap-3">
              <span aria-hidden="true" className="text-accent-ink font-mono">
                ▸
              </span>
              <span>
                <RichText text={b[locale]} />
              </span>
            </li>
          ))}
        </ul>

        {item.disclaimer ? (
          <p className="border-orange text-orange-ink mt-5 border-l-2 pl-3 text-sm font-medium">
            {item.disclaimer[locale]}
          </p>
        ) : null}
      </div>

      <div className="col-span-12 flex flex-col gap-6 lg:col-span-5">
        <div>
          <h4 className="text-hud text-muted">{t('keyNumbers')}</h4>
          <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-5">
            {item.numbers.map((n) => (
              <div key={n.value} className="border-line border-t pt-2">
                <dt className="sr-only">{n.label[locale]}</dt>
                <dd>
                  <span className="text-numeral text-accent-ink block">{n.value}</span>
                  <span className="text-muted mt-1 block text-sm">{n.label[locale]}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {item.slug === 'ma-cvar-ts-uav' ? <UavIllustration label={t('illustration')} /> : null}
        {item.slug === 'vcci' ? <Pipeline steps={vcciPipeline} label={t('pipeline')} /> : null}

        {item.plannedOutputs ? (
          <div>
            <h4 className="text-hud text-muted">{t('plannedOutputs')}</h4>
            <ul className="mt-2 space-y-1 font-mono text-sm">
              {item.plannedOutputs.map((o) => (
                <li key={o.label.en}>
                  <span className={o.done ? 'text-ok' : 'text-muted'} aria-hidden="true">
                    {o.done ? '[✔]' : '[ ]'}
                  </span>{' '}
                  {o.label[locale]}
                  {o.done ? <span className="sr-only"> ✔</span> : null}
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        <div className="space-y-3">
          {item.tagGroups ? (
            item.tagGroups.map((g) => (
              <div key={g.label.en}>
                <h4 className="text-hud text-muted mb-2">{g.label[locale]}</h4>
                <ul className="flex flex-wrap gap-1.5">
                  {g.tags.map((tag) => (
                    <li key={tag}>
                      <Tag>{tag}</Tag>
                    </li>
                  ))}
                </ul>
              </div>
            ))
          ) : (
            <ul className="flex flex-wrap gap-1.5">
              {item.tags.map((tag) => (
                <li key={tag}>
                  <Tag>{tag}</Tag>
                </li>
              ))}
            </ul>
          )}
          {item.todos
            .filter((x) => !x.includes('status'))
            .map((x) => (
              <Todo key={x}>{x}</Todo>
            ))}
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-3">
          {item.preprintOnRequest ? (
            <>
              <PreprintButton
                subject={t('preprintSubject', { title: item.shortTitle })}
                label={t('preprint')}
              />
              <p className="text-muted w-full text-sm">{t('underReview')}</p>
            </>
          ) : null}
          {item.links.map((l) => (
            <Fragment key={l.href}>
              <a href={l.href} className="btn btn-ghost" target="_blank" rel="noopener">
                {l.label[locale]}
              </a>
            </Fragment>
          ))}
          {!item.preprintOnRequest && item.links.length === 0 ? (
            <p className="text-muted font-mono text-xs">
              {'// '}
              {t('noLinks')}
            </p>
          ) : null}
        </div>
      </div>
    </Card>
  );
}
