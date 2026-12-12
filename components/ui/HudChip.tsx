import type { ReactNode } from 'react';
import { cn } from './cn';

export type ChipTone = 'solid' | 'accent' | 'orange' | 'muted';

export function HudChip({
  tone = 'accent',
  children,
  className,
}: {
  tone?: ChipTone;
  children: ReactNode;
  className?: string;
}) {
  return <span className={cn('chip', `chip-${tone}`, className)}>{children}</span>;
}

export function Tag({ children }: { children: ReactNode }) {
  return <span className="tag">{children}</span>;
}
