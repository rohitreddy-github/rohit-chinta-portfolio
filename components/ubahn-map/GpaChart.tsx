import { useLocale, useTranslations } from 'next-intl';
import { semesters } from '@/content';

// Geometry (viewBox units)
const W = 880;
const H = 330;
const PAD = { l: 56, r: 24, t: 36, b: 64 };
const Y_MIN = 7;
const Y_MAX = 10;
const TICKS = [7, 7.5, 8, 8.5, 9, 9.5, 10];

const x = (n: number) => PAD.l + ((n - 1) / (semesters.length - 1)) * (W - PAD.l - PAD.r);
const y = (v: number) => PAD.t + ((Y_MAX - v) / (Y_MAX - Y_MIN)) * (H - PAD.t - PAD.b);

/** Semester-wise CGPA / SGPA line chart (data from the grade cards), with a table view below. */
export function GpaChart() {
  const locale = useLocale() as 'en' | 'de';
  const t = useTranslations('Experience');
  const done = semesters.filter((s) => s.done && s.cgpa && s.sgpa);
  const fmt = (v: string) => (locale === 'de' ? v.replace('.', ',') : v);

  const line = (key: 'cgpa' | 'sgpa') =>
    done.map((s, i) => `${i ? 'L' : 'M'}${x(s.n)} ${y(Number(s[key]))}`).join(' ');

  const last = done[done.length - 1];
  const firstUpcoming = semesters.find((s) => !s.done);
  const summary = t('chartSummary', {
    from: fmt(done[0].cgpa!),
    to: fmt(last.cgpa!),
    n: last.n,
  });

  return (
    <figure>
      <div className="mb-3 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-sm">
        <span className="flex items-center gap-2">
          <svg width="28" height="10" aria-hidden="true">
            <line x1="0" y1="5" x2="28" y2="5" stroke="var(--yellow)" strokeWidth="3" />
            <circle cx="14" cy="5" r="4" fill="var(--yellow)" />
          </svg>
          {t('cgpaLong')}
        </span>
        <span className="flex items-center gap-2">
          <svg width="28" height="10" aria-hidden="true">
            <line
              x1="0"
              y1="5"
              x2="28"
              y2="5"
              stroke="var(--fg-muted)"
              strokeWidth="2"
              strokeDasharray="5 4"
            />
            <rect x="11" y="2" width="6" height="6" fill="var(--fg-muted)" />
          </svg>
          {t('sgpaLong')}
        </span>
      </div>

      <div
        className="-mx-2 overflow-x-auto px-2"
        tabIndex={0}
        role="region"
        aria-label={t('semesterTitle')}
      >
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="gpa-chart w-full min-w-[640px]"
          role="img"
          aria-label={summary}
        >
          {/* upcoming semesters */}
          {firstUpcoming ? (
            <g>
              <rect
                x={x(firstUpcoming.n) - 30}
                y={PAD.t - 12}
                width={W - PAD.r - x(firstUpcoming.n) + 30}
                height={H - PAD.t - PAD.b + 12}
                fill="var(--fg)"
                opacity="0.04"
              />
              <text
                x={(x(firstUpcoming.n) + x(semesters.length)) / 2}
                y={y(9.75)}
                textAnchor="middle"
                className="gpa-note"
              >
                {t('upcomingNote')}
              </text>
            </g>
          ) : null}

          {/* grid + y axis */}
          {TICKS.map((v) => (
            <g key={v}>
              <line
                x1={PAD.l}
                x2={W - PAD.r}
                y1={y(v)}
                y2={y(v)}
                stroke="var(--line)"
                strokeWidth="1"
              />
              <text x={PAD.l - 10} y={y(v) + 4} textAnchor="end" className="gpa-axis">
                {fmt(v.toFixed(1))}
              </text>
            </g>
          ))}

          {/* x axis */}
          {semesters.map((s) => (
            <g key={s.n}>
              <text x={x(s.n)} y={H - PAD.b + 22} textAnchor="middle" className="gpa-axis-strong">
                S{s.n}
              </text>
              <text x={x(s.n)} y={H - PAD.b + 40} textAnchor="middle" className="gpa-axis">
                {s.done ? s.period[locale] : '—'}
              </text>
            </g>
          ))}

          {/* projection from the last result into the upcoming semesters */}
          <path
            d={`M${x(last.n)} ${y(Number(last.cgpa))} H${x(semesters.length)}`}
            stroke="var(--yellow)"
            strokeWidth="2"
            strokeDasharray="2 7"
            strokeLinecap="round"
            fill="none"
            opacity="0.6"
          />

          <path
            d={line('sgpa')}
            className="gpa-line"
            stroke="var(--fg-muted)"
            strokeWidth="2"
            strokeDasharray="6 5"
            fill="none"
          />
          <path
            d={line('cgpa')}
            className="gpa-line"
            stroke="var(--yellow)"
            strokeWidth="3"
            strokeLinejoin="round"
            fill="none"
          />

          {done.map((s) => (
            <g key={s.n} className="gpa-point">
              <title>
                {`${t('semester', { n: s.n })} · ${s.period[locale]} — ${t('cgpa')} ${fmt(s.cgpa!)} · ${t('sgpa')} ${fmt(s.sgpa!)} · ${t('credits', { n: s.credits ?? 0 })}`}
              </title>
              <rect
                x={x(s.n) - 4}
                y={y(Number(s.sgpa)) - 4}
                width="8"
                height="8"
                fill="var(--fg-muted)"
                stroke="var(--bg)"
                strokeWidth="2"
              />
              <circle
                cx={x(s.n)}
                cy={y(Number(s.cgpa))}
                r="6"
                fill="var(--yellow)"
                stroke="var(--bg)"
                strokeWidth="2"
              />
              <text
                x={x(s.n)}
                y={y(Number(s.cgpa)) + (Number(s.cgpa) >= Number(s.sgpa) ? -14 : 24)}
                textAnchor="middle"
                className="gpa-value"
              >
                {fmt(s.cgpa!)}
              </text>
              {/* generous invisible hit target for the tooltip */}
              <rect
                x={x(s.n) - 30}
                y={PAD.t}
                width="60"
                height={H - PAD.t - PAD.b}
                fill="transparent"
              />
            </g>
          ))}
        </svg>
      </div>

      <figcaption className="sr-only">{summary}</figcaption>

      {/* table view */}
      <div className="mt-6 overflow-x-auto">
        <table className="gpa-table w-full min-w-[560px] font-mono text-sm">
          <thead>
            <tr>
              <th scope="row">{t('semesterShort')}</th>
              {semesters.map((s) => (
                <th key={s.n} scope="col">
                  S{s.n}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">{t('examMonth')}</th>
              {semesters.map((s) => (
                <td key={s.n}>{s.done ? s.period[locale] : t('byJune2027')}</td>
              ))}
            </tr>
            <tr>
              <th scope="row">{t('sgpa')}</th>
              {semesters.map((s) => (
                <td key={s.n}>{s.sgpa ? fmt(s.sgpa) : '—'}</td>
              ))}
            </tr>
            <tr>
              <th scope="row">{t('cgpa')}</th>
              {semesters.map((s) => (
                <td key={s.n} className="text-accent-ink font-semibold">
                  {s.cgpa ? fmt(s.cgpa) : '—'}
                </td>
              ))}
            </tr>
            <tr>
              <th scope="row">{t('creditsShort')}</th>
              {semesters.map((s) => (
                <td key={s.n}>{s.credits ?? '—'}</td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </figure>
  );
}
