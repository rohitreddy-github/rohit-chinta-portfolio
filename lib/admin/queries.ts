import 'server-only';
import { and, count, countDistinct, desc, eq, gte, isNotNull, sql } from 'drizzle-orm';
import type { DB } from '../db';
import { messages, pageViews } from '../db/schema';

export type Stats = Awaited<ReturnType<typeof getStats>>;

export async function getStats(db: DB) {
  const since = new Date(Date.now() - 30 * 24 * 3600 * 1000);
  const pv = and(eq(pageViews.event, 'pageview'), gte(pageViews.ts, since));
  const day = sql<string>`to_char(date_trunc('day', ${pageViews.ts}), 'YYYY-MM-DD')`;

  const [daily, pages, referrers, countries, locales, events, inbox] = await Promise.all([
    db
      .select({ day, views: count(), visitors: countDistinct(pageViews.visitorHash) })
      .from(pageViews)
      .where(pv)
      .groupBy(day)
      .orderBy(day),
    db
      .select({ key: pageViews.path, n: count() })
      .from(pageViews)
      .where(pv)
      .groupBy(pageViews.path)
      .orderBy(desc(count()))
      .limit(10),
    db
      .select({ key: pageViews.referrerHost, n: count() })
      .from(pageViews)
      .where(and(pv, isNotNull(pageViews.referrerHost)))
      .groupBy(pageViews.referrerHost)
      .orderBy(desc(count()))
      .limit(10),
    db
      .select({ key: pageViews.country, n: countDistinct(pageViews.visitorHash) })
      .from(pageViews)
      .where(and(pv, isNotNull(pageViews.country)))
      .groupBy(pageViews.country)
      .orderBy(desc(countDistinct(pageViews.visitorHash)))
      .limit(15),
    db
      .select({ key: pageViews.locale, n: count() })
      .from(pageViews)
      .where(pv)
      .groupBy(pageViews.locale),
    db
      .select({ key: pageViews.event, n: count() })
      .from(pageViews)
      .where(gte(pageViews.ts, since))
      .groupBy(pageViews.event),
    db
      .select()
      .from(messages)
      .where(eq(messages.archived, false))
      .orderBy(desc(messages.createdAt))
      .limit(100),
  ]);

  // fill missing days so the chart always shows 30 bars
  const byDay = new Map(daily.map((d) => [d.day, d]));
  const days = Array.from({ length: 30 }, (_, i) => {
    const d = new Date(Date.now() - (29 - i) * 24 * 3600 * 1000).toISOString().slice(0, 10);
    return { day: d, views: byDay.get(d)?.views ?? 0, visitors: byDay.get(d)?.visitors ?? 0 };
  });
  const ev = Object.fromEntries(events.map((e) => [e.key, e.n])) as Record<string, number>;

  return {
    days,
    pages,
    referrers,
    countries,
    locales,
    cvDownloads: ev.cv_download ?? 0,
    terminalCommands: ev.terminal_cmd ?? 0,
    contactSubmits: ev.contact_submit ?? 0,
    inbox,
  };
}
