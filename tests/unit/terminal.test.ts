import { describe, expect, it } from 'vitest';
import en from '@/messages/en.json';
import de from '@/messages/de.json';
import { COMMANDS, complete, run, tokenize, type Translate } from '@/lib/terminal/commands';
import { CV_PATH, profile, projects, research } from '@/content';

function translator(messages: { Terminal: Record<string, unknown> }): Translate {
  return (key, vars = {}) => {
    const raw = key
      .split('.')
      .reduce<unknown>((o, k) => (o as Record<string, unknown>)?.[k], messages.Terminal);
    if (typeof raw !== 'string') throw new Error(`missing Terminal.${key}`);
    return raw.replace(/\{(\w+)\}/g, (_, v) => String(vars[v] ?? `{${v}}`));
  };
}
const ctx = (over: Partial<Parameters<typeof run>[1]> = {}) => ({
  locale: 'en' as const,
  t: translator(en),
  history: [],
  email: 'someone@example.com',
  ...over,
});

describe('terminal parser', () => {
  it('tokenizes and ignores extra whitespace', () => {
    expect(tokenize('  research   2 ')).toEqual(['research', '2']);
  });

  it('has a help line for every command in both languages', () => {
    for (const c of COMMANDS) {
      expect(en.Terminal.help).toHaveProperty(c);
      expect(de.Terminal.help).toHaveProperty(c);
    }
    expect(run('help', ctx()).lines.length).toBe(COMMANDS.length + 1);
  });

  it('reports unknown commands', () => {
    expect(run('rm -rf /', ctx()).lines[0]).toBe('command not found: rm — try `help`');
  });

  it('is case-insensitive for command names', () => {
    expect(run('WHOAMI', ctx()).lines[0]).toBe(profile.name);
  });

  it('lists and details research from content', () => {
    expect(run('research', ctx()).lines).toHaveLength(research.length + 1);
    expect(run('research 1', ctx()).lines[0]).toBe(research[0].title.en);
    expect(run('research 9', ctx()).lines[0]).toMatch(/no entry 9/);
  });

  it('details projects in the requested locale', () => {
    expect(run('projects 2', ctx({ locale: 'de', t: translator(de) })).lines[0]).toContain(
      projects[1].subtitle.de,
    );
  });

  it('returns UI effects', () => {
    expect(run('cv', ctx()).effect).toEqual({ type: 'download', href: CV_PATH });
    expect(run('contact', ctx()).effect).toEqual({ type: 'scroll', id: 'contact' });
    expect(run('lang de', ctx()).effect).toEqual({ type: 'lang', locale: 'de' });
    expect(run('theme light', ctx()).effect).toEqual({ type: 'theme', theme: 'light' });
    expect(run('github', ctx()).effect).toEqual({ type: 'open', href: profile.github });
    expect(run('clear', ctx()).effect).toEqual({ type: 'clear' });
    expect(run('exit', ctx()).effect).toEqual({ type: 'exit' });
  });

  it('validates arguments', () => {
    expect(run('lang fr', ctx()).effect).toBeUndefined();
    expect(run('theme blue', ctx()).lines[0]).toMatch(/usage/);
  });

  it('sudo hire rohit includes the email, other sudo is denied', () => {
    expect(run('sudo hire rohit', ctx()).lines.join('\n')).toContain('someone@example.com');
    expect(run('sudo rm', ctx()).lines[0]).toMatch(/nice try/);
  });

  it('shows history', () => {
    expect(run('history', ctx({ history: ['help', 'whoami'] })).lines).toEqual([
      '   1  help',
      '   2  whoami',
    ]);
  });

  it('localises output', () => {
    expect(run('nope', ctx({ locale: 'de', t: translator(de) })).lines[0]).toMatch(
      /^Befehl nicht gefunden/,
    );
  });
});

describe('tab completion', () => {
  it('completes a unique command', () => {
    expect(complete('wh').value).toBe('whoami ');
  });
  it('returns options for an ambiguous prefix', () => {
    const c = complete('c');
    expect(c.options).toEqual(expect.arrayContaining(['cv', 'contact', 'clear', 'certs']));
  });
  it('completes arguments', () => {
    expect(complete('lang d').value).toBe('lang de');
    expect(complete('theme ').options).toEqual(['dark', 'light']);
    expect(complete('sudo h').value).toBe('sudo hire rohit');
  });
});
