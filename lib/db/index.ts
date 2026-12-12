import 'server-only';
import { neon } from '@neondatabase/serverless';
import { drizzle, type NeonHttpDatabase } from 'drizzle-orm/neon-http';
import * as schema from './schema';

export type DB = NeonHttpDatabase<typeof schema>;
let cached: DB | null = null;

/** Lazily connects so that builds and local dev work without DATABASE_URL. */
export function getDb(): DB | null {
  const url = process.env.DATABASE_URL;
  if (!url) return null;
  cached ??= drizzle({ client: neon(url), schema });
  return cached;
}

export { schema };
