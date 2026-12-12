import { useLocale, useTranslations } from 'next-intl';
import { inventory, usedIn } from '@/content';
import { Pips } from '@/components/ui/Pips';
import { Section } from '@/components/ui/Section';
import { SectionHeader } from '@/components/ui/SectionHeader';

function slug(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-');
}

export function Inventory() {
  const locale = useLocale() as 'en' | 'de';
  const t = useTranslations('Skills');
  const ts = useTranslations('Stage');

  return (
    <Section id="skills" labelledBy="skills-title">
      <SectionHeader
        id="skills-title"
        stage={5}
        stageLabel={ts('label')}
        title={ts('skills.title')}
        comment={ts('skills.comment')}
      />
      <div className="space-y-8">
        {inventory.map((g, gi) => (
          <div
            key={g.slot}
            className="grid-12 items-start"
            data-reveal
            style={{ ['--reveal-i' as string]: gi }}
          >
            <h3 className="col-span-12 md:col-span-3">
              <span className="text-hud text-accent-ink block">{g.slot}</span>
              <span className="font-display mt-1 block text-xl font-semibold">
                {g.label[locale]}
              </span>
            </h3>
            <ul className="col-span-12 grid grid-cols-2 gap-2 sm:grid-cols-3 md:col-span-9 lg:grid-cols-4">
              {g.items.map((item) => {
                const tipId = `tip-${g.slot}-${slug(item.name)}`;
                const used = usedIn(item);
                return (
                  <li key={item.name} className="slot-wrap relative">
                    <button type="button" className="slot" aria-describedby={tipId}>
                      <span className="block text-left text-[0.95rem] leading-tight">
                        {item.name}
                      </span>
                      {item.level ? (
                        <Pips level={item.level} label={t('level', { level: item.level })} />
                      ) : (
                        <span className="h-2" aria-hidden="true" />
                      )}
                    </button>
                    <span role="tooltip" id={tipId} className="slot-tip">
                      {used.length ? t('usedIn', { list: used.join(', ') }) : t('notInProjects')}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
        <p className="text-muted font-mono text-xs">{t('levelNote')}</p>
      </div>
    </Section>
  );
}
