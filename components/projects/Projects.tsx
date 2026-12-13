import { useTranslations } from 'next-intl';
import { profile, projects } from '@/content';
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
      </ul>
      <p className="mt-10 font-mono text-sm">
        <span className="prompt">rohit@srm-ap:~$</span> {t('archiveCmd')}
        <br />
        <a href={profile.github} target="_blank" rel="me noopener" className="link">
          {t('archiveText')}
        </a>
      </p>
    </Section>
  );
}
