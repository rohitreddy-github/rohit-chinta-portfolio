import { z } from 'zod';

/** Every user-facing long-form string exists in both languages. Empty strings fail the build. */
export const l10n = z
  .object({ en: z.string().trim().min(1), de: z.string().trim().min(1) })
  .strict();
export type L10n = z.infer<typeof l10n>;
export type Locale = keyof L10n;

const url = z.string().url();
const number = z.object({ value: z.string().min(1), label: l10n });
const link = z.object({ label: l10n, href: z.string().min(1) });

export const profileSchema = z.object({
  name: z.string(),
  shortName: z.string(),
  monogram: z.string(),
  tagline: l10n,
  status: l10n,
  location: l10n,
  phone: z.string(),
  linkedin: url,
  github: url,
  university: z.string(),
  graduation: l10n,
  hud: z.array(z.object({ key: z.string(), label: l10n })).min(1),
});

export const aboutSchema = z.object({
  heroSub: l10n,
  about: z.array(l10n).min(1),
  whyGermany: l10n,
  photoCaption: l10n,
  photoAlt: l10n,
  hobbies: l10n,
});

export const researchSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  code: z.string(),
  title: l10n,
  shortTitle: z.string(),
  status: z.enum(['submitted', 'manuscript', 'ongoing', 'published']),
  statusLabel: l10n,
  subLabel: l10n.optional(),
  role: l10n,
  people: z.string(),
  mentor: z.string().optional(),
  summary: l10n,
  bullets: z.array(l10n).min(2).max(3),
  numbers: z.array(number),
  tags: z.array(z.string()).min(1),
  tagGroups: z.array(z.object({ label: l10n, tags: z.array(z.string()).min(1) })).optional(),
  links: z.array(link),
  disclaimer: l10n.optional(),
  plannedOutputs: z.array(z.object({ label: l10n, done: z.boolean() })).optional(),
  preprintOnRequest: z.boolean().default(false),
  /** Extra chip next to the status chip (e.g. "Ready to submit"). */
  statusNote: l10n.optional(),
  /** Plain note shown where a link/DOI would go (e.g. "Not yet submitted"). */
  linkNote: l10n.optional(),
});

export const projectSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  dir: z.string(),
  code: z.string(),
  title: z.string(),
  subtitle: l10n,
  /** Field label shown as a chip, e.g. "Cloud DevOps". */
  category: l10n,
  featured: z.boolean(),
  team: z.boolean().default(false),
  repo: url.optional(),
  repoLabel: l10n.optional(),
  demo: url.optional(),
  problem: l10n,
  built: z.array(l10n).min(1),
  numbers: z.array(number).optional(),
  stack: z.array(z.string()).min(1),
  status: l10n.optional(),
  hook: l10n.optional(),
  diagram: z.string().optional(),
  screenshots: z
    .array(
      z.object({
        src: z.string().regex(/^\/img\/projects\/[a-z0-9-]+\.webp$/),
        width: z.number().int().positive(),
        height: z.number().int().positive(),
        alt: l10n,
        caption: l10n,
      }),
    )
    .optional(),
});

export const stationSchema = z.object({
  id: z.string(),
  line: z.enum(['industry', 'research', 'terminus']),
  date: l10n,
  title: l10n,
  org: l10n.optional(),
  description: l10n,
  details: z.array(l10n).default([]),
  ref: z.string().optional(),
});

export const inventoryItemSchema = z.object({
  name: z.string(),
  level: z.union([z.literal(2), z.literal(3), z.literal(4)]).optional(),
  /** extra tag spellings used to derive "Used in" from project/research tags */
  aliases: z.array(z.string()).default([]),
});
export const inventoryGroupSchema = z.object({
  slot: z.enum(['WEAPON', 'TOOL', 'ARMOR', 'POTION', 'RUNE']),
  label: l10n,
  items: z.array(inventoryItemSchema).min(1),
});

export const degreeSchema = z.object({
  title: l10n,
  institution: z.string(),
  board: z.string().optional(),
  period: l10n,
  grade: l10n,
});
export const academicsSchema = z.object({
  degrees: z.array(degreeSchema).min(1),
  coursework: z.array(z.object({ group: l10n, items: z.array(z.string()).min(1) })).min(1),
  scores: z.array(z.object({ label: z.string(), value: z.string(), sub: l10n.optional() })).min(1),
  languages: z.array(z.object({ name: l10n, level: l10n })).min(1),
});

export const certSchema = z.object({
  slug: z.string(),
  title: l10n,
  issuer: z.string(),
  date: l10n,
  year: z.string(),
  credentialId: z.string().optional(),
  file: z.string().regex(/^\/certs\/[a-z0-9-]+\.pdf$/),
  extraFile: z
    .object({ label: l10n, file: z.string().regex(/^\/certs\/[a-z0-9-]+\.pdf$/) })
    .optional(),
  thumb: z.string().regex(/^\/certs\/thumbs\/[a-z0-9-]+\.webp$/),
});

export type Profile = z.infer<typeof profileSchema>;
export type About = z.infer<typeof aboutSchema>;
export type ResearchItem = z.infer<typeof researchSchema>;
export type Project = z.infer<typeof projectSchema>;
export type Station = z.infer<typeof stationSchema>;
export type InventoryGroup = z.infer<typeof inventoryGroupSchema>;
export type InventoryItem = z.infer<typeof inventoryItemSchema>;
export type Academics = z.infer<typeof academicsSchema>;
export type Cert = z.infer<typeof certSchema>;
