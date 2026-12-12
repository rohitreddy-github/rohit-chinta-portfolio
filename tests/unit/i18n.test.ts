import { describe, expect, it } from 'vitest';
import en from '@/messages/en.json';
import de from '@/messages/de.json';

type Tree = { [k: string]: string | Tree };

function leaves(tree: Tree, prefix = ''): Map<string, string> {
  const out = new Map<string, string>();
  for (const [k, v] of Object.entries(tree)) {
    const key = prefix ? `${prefix}.${k}` : k;
    if (typeof v === 'string') out.set(key, v);
    else for (const [kk, vv] of leaves(v, key)) out.set(kk, vv);
  }
  return out;
}

function placeholders(s: string): string[] {
  return [...s.matchAll(/\{(\w+)/g)].map((m) => m[1]).sort();
}

describe('i18n message files', () => {
  const enLeaves = leaves(en as Tree);
  const deLeaves = leaves(de as Tree);

  it('DE has every EN key', () => {
    const missing = [...enLeaves.keys()].filter((k) => !deLeaves.has(k));
    expect(missing).toEqual([]);
  });

  it('EN has every DE key', () => {
    const extra = [...deLeaves.keys()].filter((k) => !enLeaves.has(k));
    expect(extra).toEqual([]);
  });

  it('has no empty strings', () => {
    const empty = [...enLeaves, ...deLeaves].filter(([, v]) => v.trim() === '').map(([k]) => k);
    expect(empty).toEqual([]);
  });

  it('uses the same ICU placeholders in both languages', () => {
    const mismatched = [...enLeaves.keys()].filter(
      (k) =>
        deLeaves.has(k) &&
        placeholders(enLeaves.get(k)!).join() !== placeholders(deLeaves.get(k)!).join(),
    );
    expect(mismatched).toEqual([]);
  });
});

describe('ICU syntax', () => {
  it('every message parses with intl-messageformat', async () => {
    const { IntlMessageFormat } = await import('intl-messageformat');
    const broken: string[] = [];
    for (const [file, tree] of [
      ['en', en],
      ['de', de],
    ] as const) {
      for (const [k, v] of leaves(tree as Tree)) {
        try {
          new IntlMessageFormat(v, file);
        } catch {
          broken.push(`${file}:${k}`);
        }
      }
    }
    expect(broken).toEqual([]);
  });
});
