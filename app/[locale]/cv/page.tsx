import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import {
  academics,
  certifications,
  CV_PATH,
  inventory,
  profile,
  projects,
  research,
  extracurriculars,
  stations,
} from '@/content';
import { ContactReveal } from '@/components/contact/Reveal';
import { PrintButton } from '@/components/site/PrintButton';
import { RichText } from '@/components/ui/RichText';
import { resolveLocale } from '@/lib/locale';
import { alternatesFor } from '@/lib/seo';
import { contactTokens, SITE_URL } from '@/lib/site';

export async function generateMetadata({ params }: PageProps<'/[locale]/cv'>): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: 'Cv' });
  return { title: t('title'), alternates: alternatesFor(locale, '/cv') };
}

function H({ children }: { children: React.ReactNode }) {
  return <h2 className="cv-h">{children}</h2>;
}

/** Print-optimised CV generated from /content (§11.4), Europass-like order. */
export default async function CvPage({ params }: PageProps<'/[locale]/cv'>) {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: 'Cv' });
  const ta = await getTranslations({ locale, namespace: 'Academics' });
  const tokens = contactTokens();
  const experience = stations.filter((s) => s.line === 'industry').reverse();

  return (
    <main id="main" className="cv-page">
      <div className="no-print wrap flex flex-wrap items-center gap-3 py-6">
        <a href={`/${locale}`} className="btn btn-ghost">
          ← {t('back')}
        </a>
        <PrintButton label={t('print')} />
        <a href={CV_PATH} download data-track="cv_download" className="btn btn-secondary">
          ↓ {t('downloadPdf')}
        </a>
      </div>

      <article className="cv-sheet">
        <header className="cv-head">
          <div>
            <h1 className="cv-name">{profile.name}</h1>
            <p className="cv-tagline">{profile.tagline[locale]}</p>
            <p className="cv-status">{profile.status[locale]}</p>
          </div>
        </header>

        <section>
          <H>{t('personal')}</H>
          <dl className="cv-kv">
            <dt>{t('email')}</dt>
            <dd>
              <ContactReveal token={tokens.email} kind="email" fallback="—" className="" />
            </dd>
            <dt>{t('phone')}</dt>
            <dd>
              <ContactReveal token={tokens.phone} kind="phone" fallback="—" className="" />
            </dd>
            <dt>{t('location')}</dt>
            <dd>{profile.location[locale]}</dd>
            <dt>LinkedIn</dt>
            <dd>{profile.linkedin.replace('https://www.', '')}</dd>
            <dt>GitHub</dt>
            <dd>{profile.github.replace('https://', '')}</dd>
            <dt>{t('web')}</dt>
            <dd>{SITE_URL.replace(/^https?:\/\//, '')}</dd>
          </dl>
        </section>

        <section>
          <H>{t('education')}</H>
          {academics.degrees.map((d) => (
            <div key={d.institution} className="cv-item">
              <div className="cv-row">
                <strong>{d.title[locale]}</strong>
                <span>{d.period[locale]}</span>
              </div>
              <div className="cv-row">
                <span>
                  {d.institution}
                  {d.board ? ` · ${d.board}` : ''}
                </span>
                <strong>{d.grade[locale]}</strong>
              </div>
            </div>
          ))}
          <p className="cv-small">
            <strong>{t('coursework')}:</strong>{' '}
            {academics.coursework.flatMap((g) => g.items).join(' · ')}
          </p>
        </section>

        <section>
          <H>{t('research')}</H>
          {research.map((r) => (
            <div key={r.slug} className="cv-item">
              <div className="cv-row">
                <strong>{r.title[locale]}</strong>
              </div>
              <p className="cv-small">
                {r.statusLabel[locale]}
                {r.subLabel ? ` · ${r.subLabel[locale]}` : ''} · {r.role[locale]}
                {r.mentor ? ` · Mentor: ${r.mentor}` : ''}
              </p>
              <ul className="cv-list">
                {r.bullets.slice(0, 2).map((b, i) => (
                  <li key={i}>
                    <RichText text={b[locale]} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section>
          <H>{t('projects')}</H>
          {projects.map((p) => (
            <div key={p.slug} className="cv-item">
              <div className="cv-row">
                <strong>
                  {p.title} — {p.subtitle[locale]}
                </strong>
              </div>
              <ul className="cv-list">
                {p.built.slice(0, 2).map((b, i) => (
                  <li key={i}>
                    <RichText text={b[locale]} />
                  </li>
                ))}
              </ul>
              <p className="cv-small">
                {p.stack.join(' · ')}
                {p.repo ? ` · ${p.repo.replace('https://', '')}` : ''}
              </p>
            </div>
          ))}
        </section>

        <section>
          <H>{t('experience')}</H>
          {experience.map((s) => (
            <div key={s.id} className="cv-item">
              <div className="cv-row">
                <strong>
                  {s.title[locale]}
                  {s.org ? `, ${s.org[locale]}` : ''}
                </strong>
                <span>{s.date[locale]}</span>
              </div>
              {s.line === 'industry' ? (
                <ul className="cv-list">
                  {[s.description, ...s.details].map((d, i) => (
                    <li key={i}>{d[locale]}</li>
                  ))}
                </ul>
              ) : null}
            </div>
          ))}
        </section>

        <section>
          <H>{t('extracurriculars')}</H>
          {extracurriculars.map((e) => (
            <div key={e.id} className="cv-item">
              <div className="cv-row">
                <strong>
                  {e.title[locale]}
                  {e.org ? `, ${e.org[locale]}` : ''}
                </strong>
                <span>{e.date[locale]}</span>
              </div>
            </div>
          ))}
        </section>

        <section>
          <H>{t('skills')}</H>
          <dl className="cv-kv">
            {inventory.map((g) => (
              <div key={g.slot} className="contents">
                <dt>{g.label[locale]}</dt>
                <dd>{g.items.map((i) => i.name).join(' · ')}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section>
          <H>{t('languages')}</H>
          <p>
            {academics.languages.map((l) => `${l.name[locale]} (${l.level[locale]})`).join(' · ')}
          </p>
          <p className="cv-small">
            <strong>{ta('scores')}:</strong>{' '}
            {academics.scores
              .map((s) => `${s.label} ${s.value}${s.sub ? ` (${s.sub[locale]})` : ''}`)
              .join(' · ')}
          </p>
        </section>

        <section>
          <H>{t('certifications')}</H>
          <ul className="cv-list">
            {certifications.map((c) => (
              <li key={c.slug}>
                <strong>{c.title[locale]}</strong> — {c.issuer}, {c.date[locale]}
                {c.credentialId ? ` · ID ${c.credentialId}` : ''}
              </li>
            ))}
          </ul>
        </section>

        <p className="cv-foot">{t('generated')}</p>
      </article>
    </main>
  );
}
