import { describe, expect, it } from 'vitest';
import * as content from '@/content';
import { l10n } from '@/content/schema';

/** Walks any value and returns every {en,de} object it contains. */
function collectL10n(value: unknown, path = '', out: Array<[string, unknown]> = []) {
  if (value && typeof value === 'object') {
    const keys = Object.keys(value);
    if (keys.includes('en') || keys.includes('de')) out.push([path, value]);
    else for (const [k, v] of Object.entries(value)) collectL10n(v, `${path}.${k}`, out);
  }
  return out;
}

describe('content layer', () => {
  it('parses with zod (import would throw otherwise)', () => {
    expect(content.research).toHaveLength(3);
    expect(content.projects).toHaveLength(5);
    expect(content.certifications).toHaveLength(4);
    expect(content.stations.length).toBeGreaterThanOrEqual(5);
  });

  it('every localised field has non-empty EN and DE text', () => {
    const all = collectL10n({
      profile: content.profile,
      about: content.about,
      research: content.research,
      projects: content.projects,
      stations: content.stations,
      extracurriculars: content.extracurriculars,
      semesters: content.semesters,
      inventory: content.inventory,
      academics: content.academics,
      certifications: content.certifications,
    });
    expect(all.length).toBeGreaterThan(100);
    const bad = all.filter(([, v]) => !l10n.safeParse(v).success).map(([p]) => p);
    expect(bad).toEqual([]);
  });

  it('keeps projects in order', () => {
    expect(content.projects.map((p) => p.slug)).toEqual([
      'k8s-observability',
      'surgetix',
      'conote',
      'researchos',
      'estimate',
    ]);
  });

  it('never presents Rohit as SailmCalm lead author', () => {
    const s = content.research.find((r) => r.slug === 'sailmcalm')!;
    expect(s.people.startsWith('Raushan Kumar Singh')).toBe(true);
    expect(s.role.en).toBe('Co-author');
  });

  it('does not hard-code an email address in content', () => {
    expect(JSON.stringify(content)).not.toMatch(/[\w.+-]+@[\w-]+\.[\w.]+/);
  });

  it('derives "used in" from project tags', () => {
    const python = content.inventory[0].items.find((i) => i.name === 'Python')!;
    expect(content.usedIn(python)).toEqual(expect.arrayContaining(['ResearchOS', 'EstiMate']));
  });

  it('only uses CV levels 2..4', () => {
    for (const g of content.inventory)
      for (const i of g.items) if (i.level) expect([2, 3, 4]).toContain(i.level);
  });
});
