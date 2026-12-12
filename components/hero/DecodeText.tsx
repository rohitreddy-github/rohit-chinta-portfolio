'use client';

import { useEffect, useRef } from 'react';
import { BOOTED_EVENT } from '@/components/boot/BootSequence';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&/<>_';

/**
 * One-time ~600 ms "decode" of the hero name (§3.5). The server renders the final text, so the
 * name is readable without JS and for crawlers; the effect only rewrites characters briefly.
 */
export function DecodeText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;

    const run = () => {
      const start = performance.now();
      const DURATION = 600;
      const tick = (now: number) => {
        const p = Math.min(1, (now - start) / DURATION);
        const revealed = Math.floor(p * text.length);
        let out = '';
        for (let i = 0; i < text.length; i++) {
          const c = text[i];
          out += i < revealed || c === ' ' ? c : GLYPHS[(Math.random() * GLYPHS.length) | 0];
        }
        el.textContent = out;
        if (p < 1) raf = requestAnimationFrame(tick);
        else el.textContent = text;
      };
      raf = requestAnimationFrame(tick);
    };

    if (document.documentElement.hasAttribute('data-boot')) {
      window.addEventListener(BOOTED_EVENT, run, { once: true });
    } else {
      run();
    }
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener(BOOTED_EVENT, run);
      el.textContent = text;
    };
  }, [text]);

  return (
    <span ref={ref} className={className} aria-hidden="true">
      {text}
    </span>
  );
}
