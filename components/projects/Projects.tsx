import { useTranslations } from 'next-intl';
import { profile, projects } from '@/content';
import { Card } from '@/components/ui/Card';
import { Section } from '@/components/ui/Section';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ProjectCard } from './ProjectCard';

export function Projects() {
  const ts = useTranslations('Stage');
  const t = useTranslations('Projects');
  return (
    <Section id="projects" labelledBy="projects-title">
      <SectionHeader
        id="projects-title"
        stage={3}
        stageLabel={ts('label')}
        title={ts('projects.title')}
        comment={ts('projects.comment')}
      />
      <ul className="grid-12">
        {projects.map((p, i) => (
          <li
            key={p.slug}
            className="col-span-12 lg:col-span-6 lg:row-span-7 lg:grid lg:grid-rows-subgrid lg:gap-y-0"
            data-reveal
            style={{ ['--reveal-i' as string]: i % 2 }}
          >
            <ProjectCard project={p} />
          </li>
        ))}
        {/* closes the two-column grid next to the last project */}
        <li
          className="col-span-12 lg:col-span-6 lg:row-span-7 lg:grid lg:grid-rows-subgrid lg:gap-y-0"
          data-reveal
          style={{ ['--reveal-i' as string]: projects.length % 2 }}
        >
          <Card
            as="div"
            className="flex h-full flex-col items-start justify-center p-5 md:p-7 lg:row-span-7"
          >
            <p className="font-mono text-sm">
              <span className="prompt">$</span> {t('exploreCmd')}
            </p>
            <h3 className="text-h3 mt-3">{t('exploreTitle')}</h3>
            <p className="text-muted mt-2">{t('exploreText')}</p>
            <a
              href={`${profile.github}?tab=repositories`}
              target="_blank"
              rel="me noopener"
              className="btn btn-primary mt-6"
            >
              {t('exploreCta')}
            </a>
          </Card>
        </li>
      </ul>
    </Section>
  );
}
