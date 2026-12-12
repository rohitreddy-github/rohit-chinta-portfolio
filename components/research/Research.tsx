import { useTranslations } from 'next-intl';
import { research } from '@/content';
import { Section } from '@/components/ui/Section';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ResearchCard } from './ResearchCard';

export function Research() {
  const ts = useTranslations('Stage');
  return (
    <Section id="research" labelledBy="research-title">
      <SectionHeader
        id="research-title"
        stage={2}
        stageLabel={ts('label')}
        title={ts('research.title')}
        comment={ts('research.comment')}
      />
      <div className="flex flex-col gap-10">
        {research.map((r, i) => (
          <div key={r.slug} data-reveal style={{ ['--reveal-i' as string]: i }}>
            <ResearchCard item={r} index={i} />
          </div>
        ))}
      </div>
    </Section>
  );
}
