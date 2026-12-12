import { notFound } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { HudChip, Tag } from '@/components/ui/HudChip';
import { Monogram } from '@/components/ui/Monogram';
import { Pips } from '@/components/ui/Pips';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Stamp } from '@/components/ui/Stamp';
import { Prompt, TerminalWindow } from '@/components/ui/TerminalWindow';
import { ThemeToggle } from '@/components/theme/ThemeToggle';

export const metadata = { robots: { index: false, follow: false } };

const SWATCHES = [
  'bg',
  'bg-raised',
  'line',
  'fg',
  'fg-muted',
  'yellow',
  'orange',
  'ok',
  'accent-ink',
  'orange-ink',
];

function Specimen() {
  return (
    <div className="grid-12 bg-bg text-fg p-8">
      <div className="col-span-12">
        <SectionHeader
          id="sg-h"
          stage={3}
          title="Things I built"
          comment="// things I built that actually run"
        />
      </div>
      <div className="col-span-12 flex flex-wrap gap-3">
        {SWATCHES.map((s) => (
          <div key={s} className="flex flex-col items-center gap-1">
            <span
              className="border-line block h-12 w-16 border"
              style={{ background: `var(--${s})` }}
            />
            <code className="text-muted font-mono text-xs">--{s}</code>
          </div>
        ))}
      </div>
      <div className="col-span-12 space-y-2">
        <p className="text-display">Rohit Chinta</p>
        <p className="text-h2">Heading H2 · Abschlussnote</p>
        <p className="text-h3">Heading H3 · Lehrveranstaltungen</p>
        <p>Body IBM Plex Sans — äöü ß. The quick brown fox jumps over the lazy dog.</p>
        <p className="text-muted">Muted secondary text.</p>
        <p className="text-hud text-accent-ink">HUD label · LV.04</p>
        <p className="text-numeral text-accent-ink">96%</p>
      </div>
      <div className="col-span-12 flex flex-wrap items-center gap-4">
        <Button>Press start</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="ghost">[ repo ↗ ]</Button>
        <ThemeToggle label="Toggle theme" />
        <Monogram size={40} />
      </div>
      <div className="col-span-12 flex flex-wrap items-center gap-3">
        <HudChip tone="solid">Submitted · ICMOCE 2027</HudChip>
        <HudChip>Manuscript</HudChip>
        <HudChip tone="orange">In progress</HudChip>
        <HudChip tone="muted">Muted</HudChip>
        <Tag>FastAPI</Tag>
        <Pips level={3} label="Level 3 of 4" />
        <Stamp top="GEPRÜFT" bottom="2026" />
      </div>
      <Card label="PRJ-01" className="col-span-12 p-6 md:col-span-6">
        <h3 className="text-h3">Card title</h3>
        <p className="text-muted mt-2">Hover me: yellow border + 4px orange hard shadow.</p>
      </Card>
      <TerminalWindow title="rohit@srm-ap: ~/research" className="col-span-12 md:col-span-6">
        <Prompt cmd="whoami" />
        <p>rohit — CS undergrad</p>
        <Prompt cursor />
      </TerminalWindow>
    </div>
  );
}

export default function StyleguidePage() {
  if (process.env.NODE_ENV === 'production') notFound();
  return (
    <main>
      <div data-theme="dark">
        <Specimen />
      </div>
      <div data-theme="light">
        <Specimen />
      </div>
    </main>
  );
}
