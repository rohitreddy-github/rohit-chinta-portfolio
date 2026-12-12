import { about } from './about';
import { academics } from './academics';
import { certifications } from './certifications';
import { extracurriculars } from './extracurriculars';
import { semesters } from './semesters';
import { stations } from './experience';
import { profile } from './profile';
import { projects } from './projects';
import { research } from './research';
import { inventory } from './skills';
import type { InventoryItem, L10n, Locale } from './schema';

export {
  about,
  academics,
  certifications,
  extracurriculars,
  inventory,
  profile,
  projects,
  research,
  semesters,
  stations,
};
export type * from './schema';

export function t(value: L10n, locale: Locale): string {
  return value[locale];
}

/** Section anchors, in page order (§2). Used by the nav, terminal and sitemap. */
export const SECTIONS = [
  { id: 'about', stage: 1 },
  { id: 'research', stage: 2 },
  { id: 'projects', stage: 3 },
  { id: 'experience', stage: 4 },
  { id: 'extracurriculars', stage: 5 },
  { id: 'skills', stage: 6 },
  { id: 'academics', stage: 7 },
  { id: 'certifications', stage: 8 },
  { id: 'contact', stage: 9 },
] as const;
export type SectionId = (typeof SECTIONS)[number]['id'];

/** "Used in: …" for an inventory slot, derived from project stacks and research tags (§9.2). */
export function usedIn(item: InventoryItem): string[] {
  const names = new Set([item.name, ...item.aliases].map((s) => s.toLowerCase()));
  const hits: string[] = [];
  for (const p of projects) if (p.stack.some((s) => names.has(s.toLowerCase()))) hits.push(p.title);
  for (const r of research)
    if (r.tags.some((s) => names.has(s.toLowerCase()))) hits.push(r.shortTitle);
  return hits;
}

export const APS_PATH = '/docs/APS_Certificate_Rohit_Nagendra_Reddy_Chinta.pdf';
export const CV_PATH = '/cv/Rohit_Nagendra_Reddy_Chinta_CV.pdf';
