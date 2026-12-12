import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { certifications } from '@/content';
import { certsProfileTodo } from '@/content/certifications';
import { Card } from '@/components/ui/Card';
import { Section } from '@/components/ui/Section';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Stamp } from '@/components/ui/Stamp';
import { Todo } from '@/components/ui/Todo';

export function Certifications() {
  const locale = useLocale() as 'en' | 'de';
  const t = useTranslations('Certs');
  const ts = useTranslations('Stage');

  return (
    <Section id="certifications" labelledBy="certifications-title">
      <SectionHeader
        id="certifications-title"
        stage={7}
        stageLabel={ts('label')}
        title={ts('certifications.title')}
        comment={ts('certifications.comment')}
      />
      <ul className="grid-12">
        {certifications.map((c, i) => (
          <li
            key={c.slug}
            className="col-span-12 sm:col-span-6 lg:col-span-3"
            data-reveal
            style={{ ['--reveal-i' as string]: i }}
          >
            <Card className="flex h-full flex-col p-4">
              <div className="border-line relative aspect-[4/3] overflow-hidden border bg-white">
                <Image
                  src={c.thumb}
                  alt={t('thumbAlt', { title: c.title[locale] })}
                  fill
                  sizes="(min-width: 1024px) 270px, (min-width: 640px) 45vw, 90vw"
                  className="object-contain"
                />
                <span className="bg-raised/90 absolute right-2 bottom-3">
                  <Stamp top={t('stampTop')} bottom={c.year} />
                </span>
              </div>
              <p className="text-hud text-muted mt-4">{c.issuer}</p>
              <h3 className="font-display mt-1 text-lg leading-tight font-semibold">
                {c.title[locale]}
              </h3>
              <p className="text-muted mt-1 font-mono text-xs">{c.date[locale]}</p>
              {c.credentialId ? (
                <p className="mt-1 font-mono text-xs break-all">
                  <span className="text-muted">{t('credentialId')}:</span> {c.credentialId}
                </p>
              ) : null}
              <div className="mt-auto flex flex-wrap gap-2 pt-4">
                <a href={c.file} target="_blank" rel="noopener" className="btn btn-ghost">
                  {t('view')}
                  <span className="sr-only"> — {c.title[locale]}</span>
                </a>
                {c.extraFile ? (
                  <a
                    href={c.extraFile.file}
                    target="_blank"
                    rel="noopener"
                    className="btn btn-ghost"
                  >
                    {c.extraFile.label[locale]} ↗
                  </a>
                ) : null}
              </div>
            </Card>
          </li>
        ))}
      </ul>
      <Todo>{certsProfileTodo}</Todo>
    </Section>
  );
}
