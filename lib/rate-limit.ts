import { sql } from 'drizzle-orm';
import type { DB } from './db';
import { rateLimits } from './db/schema';

export type Hit = { count: number; windowStart: Date };

export interface RateLimitStore {
  /** Atomically records one hit for `key` in a fixed window and returns the new state. */
  hit(key: string, windowMs: number, now: Date): Promise<Hit>;
}

export type Decision = { allowed: boolean; remaining: number; resetAt: Date };

export async function rateLimit(
  store: RateLimitStore,
  key: string,
  { limit, windowMs, now = new Date() }: { limit: number; windowMs: number; now?: Date },
): Promise<Decision> {
  const { count, windowStart } = await store.hit(key, windowMs, now);
  return {
    allowed: count <= limit,
    remaining: Math.max(0, limit - count),
    resetAt: new Date(windowStart.getTime() + windowMs),
  };
}

/** In-memory store: unit tests and local development without a database. */
export class MemoryStore implements RateLimitStore {
  private rows = new Map<string, Hit>();
  async hit(key: string, windowMs: number, now: Date): Promise<Hit> {
    const row = this.rows.get(key);
    const next =
      !row || now.getTime() - row.windowStart.getTime() >= windowMs
        ? { count: 1, windowStart: now }
        : { count: row.count + 1, windowStart: row.windowStart };
    this.rows.set(key, next);
    return next;
  }
}

/** Postgres store: a single atomic upsert per hit (rate_limits table). */
export class DbStore implements RateLimitStore {
  constructor(private db: DB) {}
  async hit(key: string, windowMs: number, now: Date): Promise<Hit> {
    const cutoff = new Date(now.getTime() - windowMs);
    const [row] = await this.db
      .insert(rateLimits)
      .values({ key, windowStart: now, count: 1 })
      .onConflictDoUpdate({
        target: rateLimits.key,
        set: {
          count: sql`case when ${rateLimits.windowStart} <= ${cutoff.toISOString()}::timestamptz then 1 else ${rateLimits.count} + 1 end`,
          windowStart: sql`case when ${rateLimits.windowStart} <= ${cutoff.toISOString()}::timestamptz then ${now.toISOString()}::timestamptz else ${rateLimits.windowStart} end`,
        },
      })
      .returning({ count: rateLimits.count, windowStart: rateLimits.windowStart });
    return row;
  }
}

const devStore = new MemoryStore();
export function storeFor(db: DB | null): RateLimitStore {
  return db ? new DbStore(db) : devStore;
}
