import fs from 'node:fs';
import { describe, expect, it } from 'vitest';

/** Reads the token blocks straight from globals.css so the test can never drift from the CSS. */
function tokens(selector: string): Record<string, string> {
  const css = fs.readFileSync('app/globals.css', 'utf8');
  const start = css.indexOf(selector);
  const block = css.slice(css.indexOf('{', start) + 1, css.indexOf('}', start));
  return Object.fromEntries(
    [...block.matchAll(/--([\w-]+):\s*(#[0-9a-fA-F]{6})/g)].map((m) => [m[1], m[2]]),
  );
}

function lum(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
const ratio = (a: string, b: string) => {
  const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
};

// [foreground, background, minimum] — 4.5 for normal text, 3 for large text / UI components
const PAIRS: [string, string, number][] = [
  ['fg', 'bg', 4.5],
  ['fg', 'bg-raised', 4.5],
  ['fg-muted', 'bg', 4.5],
  ['fg-muted', 'bg-raised', 4.5],
  ['accent-ink', 'bg', 4.5],
  ['accent-ink', 'bg-raised', 4.5],
  ['orange-ink', 'bg', 4.5],
  ['orange-ink', 'bg-raised', 4.5],
  ['ok', 'bg-raised', 4.5],
  ['ok', 'bg', 4.5],
  ['on-accent', 'yellow', 4.5], // primary button + solid chips
  ['yellow', 'bg', 3], // large display text, borders, focus ring
  ['orange', 'bg', 3], // hard shadows, rails (non-text UI)
  ['fg-muted', 'bg', 3], // form field borders
];

describe.each([
  ['dark', ":root,\n[data-theme='dark']"],
  ['light', "[data-theme='light']"],
])('WCAG 2.2 AA contrast · %s theme', (_name, selector) => {
  const t = tokens(selector);
  it.each(PAIRS)('%s on %s ≥ %d', (fg, bg, min) => {
    expect(t[fg], `missing --${fg}`).toBeDefined();
    expect(t[bg], `missing --${bg}`).toBeDefined();
    expect(Number(ratio(t[fg], t[bg]).toFixed(2))).toBeGreaterThanOrEqual(min);
  });
});
