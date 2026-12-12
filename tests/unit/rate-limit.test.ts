import { describe, expect, it } from 'vitest';
import { MemoryStore, rateLimit } from '@/lib/rate-limit';
import { dailyVisitorHash, hashIp } from '@/lib/hash';

const HOUR = 3600_000;

describe('rate limiter', () => {
  it('allows 3 hits per hour, blocks the 4th', async () => {
    const store = new MemoryStore();
    const t0 = new Date('2026-12-01T10:00:00Z');
    const results = [];
    for (let i = 0; i < 4; i++) {
      results.push(
        (
          await rateLimit(store, 'k', {
            limit: 3,
            windowMs: HOUR,
            now: new Date(t0.getTime() + i * 1000),
          })
        ).allowed,
      );
    }
    expect(results).toEqual([true, true, true, false]);
  });

  it('resets after the window', async () => {
    const store = new MemoryStore();
    const t0 = new Date('2026-12-01T10:00:00Z');
    for (let i = 0; i < 3; i++) await rateLimit(store, 'k', { limit: 3, windowMs: HOUR, now: t0 });
    const later = await rateLimit(store, 'k', {
      limit: 3,
      windowMs: HOUR,
      now: new Date(t0.getTime() + HOUR),
    });
    expect(later).toMatchObject({ allowed: true, remaining: 2 });
  });

  it('keys are independent', async () => {
    const store = new MemoryStore();
    const now = new Date();
    for (let i = 0; i < 3; i++) await rateLimit(store, 'a', { limit: 3, windowMs: HOUR, now });
    expect((await rateLimit(store, 'b', { limit: 3, windowMs: HOUR, now })).allowed).toBe(true);
  });
});

describe('hashing', () => {
  it('never returns the raw IP and is stable', () => {
    expect(hashIp('203.0.113.7')).not.toContain('203.0.113.7');
    expect(hashIp('203.0.113.7')).toBe(hashIp('203.0.113.7'));
    expect(hashIp('203.0.113.7')).toMatch(/^[0-9a-f]{64}$/);
  });

  it('visitor hash rotates daily', () => {
    const a = dailyVisitorHash('1.2.3.4', 'UA', new Date('2026-12-01T23:59:00Z'));
    const b = dailyVisitorHash('1.2.3.4', 'UA', new Date('2026-12-02T00:01:00Z'));
    expect(a).not.toBe(b);
  });
});
