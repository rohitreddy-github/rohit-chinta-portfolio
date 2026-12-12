import { useLocale, useTranslations } from 'next-intl';
import { stations, type Station } from '@/content';
import { researchDatesTodo } from '@/content/experience';
import { Section } from '@/components/ui/Section';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Todo } from '@/components/ui/Todo';

type Line = Station['line'];

const COLOR: Record<Line, string> = {
  research: 'var(--yellow)',
  industry: 'var(--orange)',
  leadership: 'var(--fg)',
  terminus: 'var(--fg)',
};
// Track heights in the SVG (viewBox 0 0 900 150)
const ROW_Y: Record<Line, number> = { research: 30, industry: 75, leadership: 120, terminus: 75 };
const colX = (i: number) => 50 + i * 100;

function firstIndex(line: Line) {
  return stations.findIndex((s) => s.line === line);
}

export function UBahnMap() {
  const locale = useLocale() as 'en' | 'de';
  const t = useTranslations('Experience');
  const ts = useTranslations('Stage');
  const term = stations.findIndex((s) => s.line === 'terminus');
  const tx = colX(term);
  const ty = ROW_Y.terminus;

  // Lines run from their first station to the terminus, bending in like a real network map.
  const paths: { line: Line; d: string }[] = [
    {
      line: 'leadership',
      d: `M${colX(firstIndex('leadership'))} ${ROW_Y.leadership} H${tx - 60} L${tx} ${ty}`,
    },
    { line: 'industry', d: `M${colX(firstIndex('industry'))} ${ROW_Y.industry} H${tx}` },
    {
      line: 'research',
      d: `M${colX(firstIndex('research'))} ${ROW_Y.research} H${tx - 60} L${tx} ${ty}`,
    },
  ];

  const legend: Line[] = ['research', 'industry', 'leadership'];

  return (
    <Section id="experience" labelledBy="experience-title">
      <SectionHeader
        id="experience-title"
        stage={4}
        stageLabel={ts('label')}
        title={ts('experience.title')}
        comment={ts('experience.comment')}
      />

      <div className="mb-8 flex flex-wrap items-center gap-x-6 gap-y-2" aria-hidden="true">
        <span className="text-hud text-muted">{t('legend')}</span>
        {legend.map((l) => (
          <span key={l} className="flex items-center gap-2 font-mono text-sm">
            <span className="inline-block h-1.5 w-8" style={{ background: COLOR[l] }} />
            {t(l)}
          </span>
        ))}
      </div>

      <div className="ubahn" data-reveal>
        {/* Desktop map graphic (decorative; the list below carries all information) */}
        <svg viewBox="0 0 900 150" className="hidden w-full lg:block" aria-hidden="true">
          {paths.map((p) => (
            <path
              key={p.line}
              d={p.d}
              pathLength={1}
              className="ubahn-line"
              fill="none"
              stroke={COLOR[p.line]}
              strokeWidth={7}
              strokeLinejoin="round"
              strokeLinecap="square"
            />
          ))}
          <path
            d={`M${tx} ${ty} H${colX(term + 1) - 14}`}
            className="ubahn-next"
            fill="none"
            stroke="var(--fg-muted)"
            strokeWidth={4}
            strokeDasharray="2 9"
            strokeLinecap="square"
          />
          <path
            d={`M${colX(term + 1) - 16} ${ty - 9} l12 9 l-12 9`}
            className="ubahn-next"
            fill="none"
            stroke="var(--fg-muted)"
            strokeWidth={4}
          />
          {stations.map((s, i) =>
            s.line === 'terminus' ? (
              <circle
                key={s.id}
                cx={colX(i)}
                cy={ty}
                r={12}
                fill="var(--bg)"
                stroke="var(--fg)"
                strokeWidth={5}
              />
            ) : (
              <circle
                key={s.id}
                cx={colX(i)}
                cy={ROW_Y[s.line]}
                r={7}
                fill="var(--bg)"
                stroke={COLOR[s.line]}
                strokeWidth={4}
              />
            ),
          )}
        </svg>

        <ol aria-label={t('mapLabel')} className="ubahn-list">
          {stations.map((s) => (
            <li
              key={s.id}
              className="ubahn-stop"
              style={{ ['--track' as string]: COLOR[s.line] }}
              data-line={s.line}
            >
              <details>
                <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                  <span className="text-muted block font-mono text-xs">{s.date[locale]}</span>
                  <span className="font-display mt-1 block text-lg leading-tight font-semibold">
                    {s.title[locale]}
                  </span>
                  {s.org ? (
                    <span className="text-muted mt-0.5 block text-sm">{s.org[locale]}</span>
                  ) : null}
                  <span
                    className="ubahn-more text-accent-ink mt-1 block font-mono text-xs"
                    aria-hidden="true"
                  >
                    +
                  </span>
                  <span className="sr-only">
                    {' '}
                    · {t(s.line)} · {t('expand')}
                  </span>
                </summary>
                <div className="mt-2 text-sm">
                  <p>{s.description[locale]}</p>
                  {s.details.length ? (
                    <ul className="mt-2 space-y-1">
                      {s.details.map((d, i) => (
                        <li key={i} className="flex gap-2">
                          <span aria-hidden="true" className="text-accent-ink">
                            ▸
                          </span>
                          {d[locale]}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  {s.ref ? (
                    <a href={`#research`} className="link mt-2 inline-block font-mono text-xs">
                      → STAGE 02
                    </a>
                  ) : null}
                </div>
              </details>
            </li>
          ))}
          <li
            className="ubahn-stop ubahn-stop-next"
            style={{ ['--track' as string]: 'var(--fg-muted)' }}
          >
            <span className="text-muted block font-mono text-xs">WS 2027</span>
            <span className="font-display text-accent-ink mt-1 block text-lg leading-tight font-semibold">
              {t('next')}
            </span>
          </li>
        </ol>
      </div>
      <Todo>{researchDatesTodo}</Todo>
    </Section>
  );
}
