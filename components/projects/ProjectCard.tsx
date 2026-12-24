import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import type { Project } from '@/content';
import { Card } from '@/components/ui/Card';
import { HudChip, Tag } from '@/components/ui/HudChip';
import { RichText } from '@/components/ui/RichText';

export function ProjectCard({ project }: { project: Project }) {
  const locale = useLocale() as 'en' | 'de';
  const t = useTranslations('Projects');
  const p = project;

  return (
    // From lg up the card spans seven shared rows (see Projects.tsx), so sections line up across a row.
    <Card
      label={p.code}
      className="flex h-full flex-col p-5 md:p-7 lg:row-span-7 lg:grid lg:grid-rows-subgrid lg:gap-y-0"
    >
      <p className="flex flex-wrap items-center gap-2 pr-16 font-mono text-sm">
        <span className="whitespace-nowrap">
          <span className="prompt">$</span> cd {p.dir}/
        </span>
        <HudChip tone="muted">{p.category[locale]}</HudChip>
        {p.featured ? <HudChip tone="solid">★ {t('featured')}</HudChip> : null}
        {p.team ? <HudChip tone="muted">{t('team')}</HudChip> : null}
        {p.status ? <HudChip tone="orange">{p.status[locale]}</HudChip> : null}
      </p>

      <div>
        <h3 className="text-h3 mt-3">
          {p.title}
          <span className="text-muted mt-1 block font-sans text-base font-normal">
            {p.subtitle[locale]}
          </span>
        </h3>

        {p.hook ? (
          <blockquote className="border-yellow mt-4 border-l-2 pl-3 text-lg italic">
            <RichText text={p.hook[locale]} />
          </blockquote>
        ) : null}
      </div>

      <div>
        <h4 className="text-hud text-muted mt-5">{t('problem')}</h4>
        <p className="mt-1">{p.problem[locale]}</p>
      </div>

      <div>
        <h4 className="text-hud text-muted mt-5">{t('built')}</h4>
        <ul className="mt-2 space-y-2 text-[0.97rem]">
          {p.built.map((b, i) => (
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
      </div>

      <div>
        {p.numbers?.length ? (
          <>
            <h4 className="text-hud text-muted mt-5">{t('numbers')}</h4>
            <dl className="mt-2 flex flex-wrap gap-x-6 gap-y-3">
              {p.numbers.map((n) => (
                <div key={n.value}>
                  <dt className="sr-only">{n.label[locale]}</dt>
                  <dd>
                    <span className="font-display text-accent-ink block text-2xl font-bold">
                      {n.value}
                    </span>
                    <span className="text-muted block text-xs">{n.label[locale]}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </>
        ) : null}
      </div>

      <div>
        <h4 className="text-hud text-muted mt-5">{t('stack')}</h4>
        <ul className="mt-2 flex flex-wrap gap-1.5">
          {p.stack.map((s) => (
            <li key={s}>
              <Tag>{s}</Tag>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-auto flex flex-wrap content-start items-start gap-2 pt-6 lg:mt-0">
        {p.repo ? (
          <a href={p.repo} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
            [ {p.repoLabel ? p.repoLabel[locale] : t('repo')} ]
            <span className="sr-only"> — {p.title} (GitHub)</span>
          </a>
        ) : null}
        {p.demo ? (
          <a href={p.demo} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
            [ {t('demo')} ]<span className="sr-only"> — {p.title}</span>
          </a>
        ) : null}
        {p.diagram ? (
          <details className="arch max-w-full open:w-full">
            <summary className="btn btn-ghost inline-flex cursor-pointer list-none [&::-webkit-details-marker]:hidden">
              <span className="arch-open">[ {t('architecture')} ]</span>
              <span className="arch-close">[ {t('hideArchitecture')} ]</span>
            </summary>
            <pre className="border-line bg-bg text-fg mt-3 overflow-x-auto border p-4 font-mono text-[0.72rem] leading-snug">
              {p.diagram}
            </pre>
          </details>
        ) : null}
        {p.screenshots?.length ? (
          <details className="arch max-w-full open:w-full">
            <summary className="btn btn-ghost inline-flex cursor-pointer list-none [&::-webkit-details-marker]:hidden">
              <span className="arch-open">[ {t('screenshots')} ]</span>
              <span className="arch-close">[ {t('hideScreenshots')} ]</span>
            </summary>
            <ul className="mt-3 grid gap-3 sm:grid-cols-3">
              {p.screenshots.map((s) => (
                <li key={s.src}>
                  <a
                    href={s.src}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link text-xs"
                  >
                    <Image
                      src={s.src}
                      alt={s.alt[locale]}
                      width={s.width}
                      height={s.height}
                      sizes="(min-width: 1024px) 180px, (min-width: 640px) 30vw, 90vw"
                      className="border-line mb-1 aspect-[4/3] w-full border object-cover object-top"
                    />
                    {s.caption[locale]} ↗
                  </a>
                </li>
              ))}
            </ul>
          </details>
        ) : null}
      </div>
    </Card>
  );
}
