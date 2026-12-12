import { describe, expect, it, vi } from 'vitest';
import { processContact, type ContactDeps } from '@/lib/contact/process';
import { MemoryStore } from '@/lib/rate-limit';
import { isBot, referrerHost, deviceType } from '@/lib/request';

const NOW = 1_800_000_000_000;

function form(over: Record<string, string> = {}) {
  const fd = new FormData();
  const base = {
    name: 'Ada Lovelace',
    email: 'ada@example.com',
    role: 'professor',
    subject: 'Master application',
    message: 'Hello Rohit, I read your UAV paper abstract.',
    locale: 'en',
    website: '',
    startedAt: String(NOW - 10_000),
    ...over,
  };
  for (const [k, v] of Object.entries(base)) fd.set(k, v);
  return fd;
}

function deps(over: Partial<ContactDeps> = {}): ContactDeps {
  return {
    store: new MemoryStore(),
    ipHash: 'h',
    now: NOW,
    save: vi.fn(async () => {}),
    send: vi.fn(async () => ({ ok: true })),
    ...over,
  };
}

describe('contact pipeline', () => {
  it('stores and emails a valid message', async () => {
    const d = deps();
    expect(await processContact(form(), d)).toEqual({ status: 'ok' });
    expect(d.save).toHaveBeenCalledOnce();
    expect(d.send).toHaveBeenCalledOnce();
  });

  it('silently drops honeypot submissions', async () => {
    const d = deps();
    expect(await processContact(form({ website: 'http://spam' }), d)).toEqual({ status: 'ok' });
    expect(d.save).not.toHaveBeenCalled();
  });

  it('reports invalid fields', async () => {
    const r = await processContact(form({ email: 'nope', message: 'short' }), deps());
    expect(r).toEqual({ status: 'error', code: 'validation', fields: ['email', 'message'] });
  });

  it('rejects submissions faster than 3 s', async () => {
    expect(await processContact(form({ startedAt: String(NOW - 1000) }), deps())).toMatchObject({
      code: 'tooFast',
    });
  });

  it('rate-limits after 3 per hour', async () => {
    const d = deps();
    for (let i = 0; i < 3; i++) expect((await processContact(form(), d)).status).toBe('ok');
    expect(await processContact(form(), d)).toMatchObject({ code: 'rate' });
  });

  it('returns a generic error when the DB fails', async () => {
    const r = await processContact(
      form(),
      deps({ save: async () => Promise.reject(new Error('down')) }),
    );
    expect(r).toMatchObject({ code: 'generic' });
  });
});

describe('request helpers', () => {
  it('detects bots', () => {
    expect(isBot('Googlebot/2.1')).toBe(true);
    expect(isBot(null)).toBe(true);
    expect(isBot('Mozilla/5.0 (Windows NT 10.0) Chrome/130')).toBe(false);
  });
  it('drops self-referrers', () => {
    expect(referrerHost('https://www.linkedin.com/feed', 'rnrc.vercel.app')).toBe('linkedin.com');
    expect(referrerHost('https://rnrc.vercel.app/en', 'rnrc.vercel.app')).toBeNull();
  });
  it('derives device from width', () => {
    expect(deviceType('', 360)).toBe('mobile');
    expect(deviceType('', 800)).toBe('tablet');
    expect(deviceType('', 1440)).toBe('desktop');
  });
});
