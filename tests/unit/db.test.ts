import fs from 'node:fs';
import path from 'node:path';
import { PGlite } from '@electric-sql/pglite';
import { drizzle } from 'drizzle-orm/pglite';
import { beforeAll, describe, expect, it, vi } from 'vitest';

vi.mock('server-only', () => ({}));

import * as schema from '@/lib/db/schema';
import { DbStore, rateLimit } from '@/lib/rate-limit';
import { getStats } from '@/lib/admin/queries';
import type { DB } from '@/lib/db';

let db: DB;

beforeAll(async () => {
  const client = new PGlite();
  const sqlText = fs.readFileSync(path.join('drizzle', '0000_init.sql'), 'utf8');
  for (const stmt of sqlText.split('--> statement-breakpoint'))
    if (stmt.trim()) await client.exec(stmt);
  db = drizzle({ client, schema }) as unknown as DB;
});

describe('database (real migration on PGlite)', () => {
  it('DB rate limiter: atomic upsert, 3 per hour, resets after window', async () => {
    const store = new DbStore(db);
    const t0 = new Date('2026-12-01T10:00:00Z');
    const opts = (ms: number) => ({
      limit: 3,
      windowMs: 3600_000,
      now: new Date(t0.getTime() + ms),
    });
    const allowed = [];
    for (let i = 0; i < 4; i++)
      allowed.push((await rateLimit(store, 'contact:x', opts(i * 1000))).allowed);
    expect(allowed).toEqual([true, true, true, false]);
    expect((await rateLimit(store, 'contact:x', opts(3600_000 + 5000))).allowed).toBe(true);
  });

  it('dashboard stats aggregate page views, events and inbox', async () => {
    const now = new Date();
    await db.insert(schema.pageViews).values([
      {
        path: '/en',
        locale: 'en',
        country: 'DE',
        device: 'desktop',
        visitorHash: 'a',
        referrerHost: 'linkedin.com',
        ts: now,
      },
      { path: '/en', locale: 'en', country: 'DE', device: 'desktop', visitorHash: 'a', ts: now },
      { path: '/de', locale: 'de', country: 'IN', device: 'mobile', visitorHash: 'b', ts: now },
      { path: '/en', event: 'cv_download', visitorHash: 'a', ts: now },
      { path: '/en', event: 'terminal_cmd', visitorHash: 'a', ts: now },
    ]);
    await db.insert(schema.messages).values({
      name: 'Ada',
      email: 'ada@example.com',
      role: 'professor',
      subject: 'Hi',
      body: 'Hello there, test message',
      locale: 'en',
      ipHash: 'h',
    });
    const s = await getStats(db);
    expect(s.days).toHaveLength(30);
    expect(s.days.at(-1)).toMatchObject({ views: 3, visitors: 2 });
    expect(s.pages[0]).toEqual({ key: '/en', n: 2 });
    expect(s.referrers).toEqual([{ key: 'linkedin.com', n: 1 }]);
    expect(s.countries[0]).toEqual({ key: 'DE', n: 1 });
    expect(s.cvDownloads).toBe(1);
    expect(s.terminalCommands).toBe(1);
    expect(s.inbox).toHaveLength(1);
  });
});
