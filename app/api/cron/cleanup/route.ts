import { lt } from 'drizzle-orm';
import { NextResponse, type NextRequest } from 'next/server';
import { getDb, schema } from '@/lib/db';

/**
 * Daily retention job (vercel.json cron): deletes page views and messages older than 12 months,
 * as promised on the privacy page. Vercel sends `Authorization: Bearer $CRON_SECRET`.
 */
export async function GET(req: NextRequest) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get('authorization') !== `Bearer ${secret}`) {
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  }
  const db = getDb();
  if (!db) return NextResponse.json({ error: 'no database' }, { status: 503 });
  const cutoff = new Date();
  cutoff.setUTCMonth(cutoff.getUTCMonth() - 12);
  const views = await db
    .delete(schema.pageViews)
    .where(lt(schema.pageViews.ts, cutoff))
    .returning({ id: schema.pageViews.id });
  const msgs = await db
    .delete(schema.messages)
    .where(lt(schema.messages.createdAt, cutoff))
    .returning({ id: schema.messages.id });
  const limits = await db
    .delete(schema.rateLimits)
    .where(lt(schema.rateLimits.windowStart, new Date(Date.now() - 24 * 3600 * 1000)))
    .returning({ key: schema.rateLimits.key });
  return NextResponse.json({
    deleted: { pageViews: views.length, messages: msgs.length, rateLimits: limits.length },
  });
}
