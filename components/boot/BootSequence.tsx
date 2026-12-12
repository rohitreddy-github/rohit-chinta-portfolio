'use client';

import { useEffect, useState } from 'react';
import { BOOT_STORAGE_KEY } from '@/lib/theme';

export const BOOTED_EVENT = 'rnrc:booted';

/**
 * First-visit boot screen (§3.5). The overlay is only displayed when the inline head script set
 * html[data-boot] (first visit in this session, JS on, no reduced motion), so it never blocks
 * the server-rendered hero underneath and is skippable with any key, click or tap.
 */
export function BootSequence({ lines, skipLabel }: { lines: string[]; skipLabel: string }) {
  const [shown, setShown] = useState<string[]>([]);

  useEffect(() => {
    const html = document.documentElement;
    if (!html.hasAttribute('data-boot')) return;

    let done = false;
    const timers: number[] = [];
    const finish = () => {
      if (done) return;
      done = true;
      timers.forEach(clearTimeout);
      try {
        sessionStorage.setItem(BOOT_STORAGE_KEY, '1');
      } catch {}
      html.setAttribute('data-boot', 'out');
      timers.push(
        window.setTimeout(() => {
          html.removeAttribute('data-boot');
          window.dispatchEvent(new CustomEvent(BOOTED_EVENT));
        }, 220),
      );
      window.removeEventListener('keydown', finish);
      window.removeEventListener('pointerdown', finish);
    };

    window.addEventListener('keydown', finish);
    window.addEventListener('pointerdown', finish);
    // ~1.2 s total: four lines, then a short hold
    lines.forEach((_, i) => {
      timers.push(window.setTimeout(() => setShown(lines.slice(0, i + 1)), 120 + i * 240));
    });
    timers.push(window.setTimeout(finish, 120 + lines.length * 240 + 180));

    return () => {
      timers.forEach(clearTimeout);
      window.removeEventListener('keydown', finish);
      window.removeEventListener('pointerdown', finish);
    };
  }, [lines]);

  return (
    <div className="boot" aria-hidden="true">
      <div className="wrap font-mono text-sm">
        {shown.map((l, i) => (
          <p key={i} className={i === shown.length - 1 ? 'cursor' : undefined}>
            <span className="text-ok">{l.slice(0, 6)}</span>
            {l.slice(6)}
          </p>
        ))}
        <p className="text-hud text-muted mt-6">{skipLabel}</p>
      </div>
    </div>
  );
}
