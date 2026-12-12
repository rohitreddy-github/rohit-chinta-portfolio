/**
 * Pure terminal engine (§11.1). Every answer is derived from /content or the message files,
 * so the terminal never duplicates facts. UI side effects are returned as `effect`.
 */
import {
  about,
  academics,
  certifications,
  CV_PATH,
  inventory,
  profile,
  projects,
  research,
} from '@/content';
import type { Locale } from '@/content';

export type Translate = (key: string, vars?: Record<string, string | number>) => string;

export type Effect =
  | { type: 'clear' }
  | { type: 'exit' }
  | { type: 'download'; href: string }
  | { type: 'scroll'; id: string }
  | { type: 'lang'; locale: Locale }
  | { type: 'theme'; theme: 'dark' | 'light' }
  | { type: 'open'; href: string };

export type Result = { lines: string[]; effect?: Effect };

export const COMMANDS = [
  'help',
  'whoami',
  'about',
  'research',
  'projects',
  'skills',
  'academics',
  'scores',
  'certs',
  'cv',
  'contact',
  'lang',
  'theme',
  'github',
  'linkedin',
  'sudo',
  'clear',
  'history',
  'exit',
] as const;
export type Command = (typeof COMMANDS)[number];

const ARGS: Partial<Record<Command, string[]>> = {
  lang: ['de', 'en'],
  theme: ['dark', 'light'],
  research: research.map((_, i) => String(i + 1)),
  projects: projects.map((_, i) => String(i + 1)),
  sudo: ['hire rohit'],
};

export function tokenize(input: string): string[] {
  return input.trim().split(/\s+/).filter(Boolean);
}

/** Tab completion: returns the completed input (unchanged if ambiguous) and the candidates. */
export function complete(input: string): { value: string; options: string[] } {
  const endsWithSpace = /\s$/.test(input);
  const parts = tokenize(input);
  if (parts.length === 0) return { value: input, options: [...COMMANDS] };
  if (parts.length === 1 && !endsWithSpace) {
    const options = COMMANDS.filter((c) => c.startsWith(parts[0].toLowerCase()));
    if (options.length === 1) return { value: `${options[0]} `, options };
    return { value: commonPrefix(options) || input, options };
  }
  const cmd = parts[0].toLowerCase() as Command;
  const rest = endsWithSpace ? '' : parts.slice(1).join(' ');
  const pool = ARGS[cmd] ?? [];
  const options = pool.filter((a) => a.startsWith(rest.toLowerCase()));
  if (options.length === 1) return { value: `${cmd} ${options[0]}`, options };
  const prefix = commonPrefix(options);
  return { value: prefix && prefix.length > rest.length ? `${cmd} ${prefix}` : input, options };
}

function commonPrefix(xs: readonly string[]): string {
  if (!xs.length) return '';
  let p = xs[0];
  for (const x of xs) while (!x.startsWith(p)) p = p.slice(0, -1);
  return p;
}

const plain = (s: string) =>
  s
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1');

function pickIndex(arg: string | undefined, max: number, t: Translate): number | string[] | null {
  if (arg === undefined) return null;
  const n = Number(arg);
  if (!Number.isInteger(n) || n < 1 || n > max) return [t('outOfRange', { n: arg, max })];
  return n - 1;
}

export type Context = { locale: Locale; t: Translate; history: string[]; email: string };

export function run(input: string, ctx: Context): Result {
  const { locale, t } = ctx;
  const parts = tokenize(input);
  if (!parts.length) return { lines: [] };
  const [rawCmd, ...args] = parts;
  const cmd = rawCmd.toLowerCase();

  switch (cmd as Command) {
    case 'help':
      return {
        lines: [t('helpHeader'), ...COMMANDS.map((c) => `  ${c.padEnd(10)} ${t(`help.${c}`)}`)],
      };

    case 'whoami':
      return {
        lines: [
          profile.name,
          profile.tagline[locale],
          `${profile.university} · ${profile.graduation[locale]}`,
          profile.status[locale],
        ],
      };

    case 'about':
      return {
        lines: [plain(about.heroSub[locale]), '', ...about.about.map((p) => plain(p[locale]))],
      };

    case 'research': {
      const idx = pickIndex(args[0], research.length, t);
      if (Array.isArray(idx)) return { lines: idx };
      if (idx === null) {
        return {
          lines: [
            ...research.map(
              (r, i) => `[${i + 1}] ${r.shortTitle} · ${r.statusLabel[locale]} · ${r.role[locale]}`,
            ),
            t('listHint', { cmd: 'research' }),
          ],
        };
      }
      const r = research[idx];
      return {
        lines: [
          r.title[locale],
          `${t('status')}: ${r.statusLabel[locale]}${r.subLabel ? ` · ${r.subLabel[locale]}` : ''}`,
          `${t('role')}: ${r.role[locale]}`,
          '',
          plain(r.summary[locale]),
          '',
          ...r.numbers.map((n) => `  ${n.value.padEnd(9)} ${n.label[locale]}`),
          ...(r.disclaimer ? ['', `! ${r.disclaimer[locale]}`] : []),
        ],
      };
    }

    case 'projects': {
      const idx = pickIndex(args[0], projects.length, t);
      if (Array.isArray(idx)) return { lines: idx };
      if (idx === null) {
        return {
          lines: [
            ...projects.map(
              (p, i) => `[${i + 1}] ${p.title}${p.featured ? ' ★' : ''} · ${p.subtitle[locale]}`,
            ),
            t('listHint', { cmd: 'projects' }),
          ],
        };
      }
      const p = projects[idx];
      return {
        lines: [
          `${p.title} · ${p.subtitle[locale]}`,
          plain(p.problem[locale]),
          '',
          ...p.built.map((b) => `▸ ${plain(b[locale])}`),
          '',
          `${t('stack')}: ${p.stack.join(' · ')}`,
          ...(p.repo ? [`${t('repo')}: ${p.repo}`] : []),
        ],
      };
    }

    case 'skills':
      return {
        lines: inventory.flatMap((g) => [
          `${g.slot} · ${g.label[locale]}`,
          '  ' +
            g.items
              .map((i) =>
                i.level ? `${i.name} ${'■'.repeat(i.level)}${'□'.repeat(4 - i.level)}` : i.name,
              )
              .join(' · '),
        ]),
      };

    case 'academics':
      return {
        lines: academics.degrees.map(
          (d) => `${d.title[locale]} · ${d.institution} · ${d.period[locale]} · ${d.grade[locale]}`,
        ),
      };

    case 'scores':
      return {
        lines: [
          ...academics.scores.map(
            (s) => `${s.label.padEnd(15)} ${s.value}${s.sub ? ` (${s.sub[locale]})` : ''}`,
          ),
          '',
          ...academics.languages.map((l) => `${l.name[locale].padEnd(15)} ${l.level[locale]}`),
        ],
      };

    case 'certs':
      return {
        lines: certifications.map(
          (c) =>
            `${c.title[locale]} · ${c.issuer} · ${c.date[locale]}${c.credentialId ? ` · ID ${c.credentialId}` : ''}`,
        ),
      };

    case 'cv':
      return { lines: [t('downloading')], effect: { type: 'download', href: CV_PATH } };

    case 'contact':
      return {
        lines: [t('scrolling', { target: '#contact' })],
        effect: { type: 'scroll', id: 'contact' },
      };

    case 'lang': {
      const l = args[0]?.toLowerCase();
      if (l !== 'de' && l !== 'en') return { lines: [t('usage', { usage: 'lang de|en' })] };
      return {
        lines: [t('langSwitched', { lang: l.toUpperCase() })],
        effect: { type: 'lang', locale: l },
      };
    }

    case 'theme': {
      const th = args[0]?.toLowerCase();
      if (th !== 'dark' && th !== 'light')
        return { lines: [t('usage', { usage: 'theme dark|light' })] };
      return { lines: [t('themeSwitched', { theme: th })], effect: { type: 'theme', theme: th } };
    }

    case 'github':
      return {
        lines: [t('opening', { target: profile.github })],
        effect: { type: 'open', href: profile.github },
      };

    case 'linkedin':
      return {
        lines: [t('opening', { target: profile.linkedin })],
        effect: { type: 'open', href: profile.linkedin },
      };

    case 'sudo': {
      if (args.join(' ').toLowerCase() !== 'hire rohit') return { lines: [t('sudoDenied')] };
      return { lines: t('sudoReply', { email: ctx.email || t('emailHidden') }).split('\n') };
    }

    case 'clear':
      return { lines: [], effect: { type: 'clear' } };

    case 'history':
      return {
        lines: ctx.history.length
          ? ctx.history.map((h, i) => `${String(i + 1).padStart(4)}  ${h}`)
          : [t('historyEmpty')],
      };

    case 'exit':
      return { lines: [t('bye')], effect: { type: 'exit' } };

    default:
      return { lines: [t('notFound', { cmd: rawCmd })] };
  }
}
