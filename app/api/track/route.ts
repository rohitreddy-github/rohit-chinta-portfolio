import { NextResponse, type NextRequest } from 'next/server';
import { z } from 'zod';
import { getDb, schema } from '@/lib/db';
import { PAGE_EVENTS } from '@/lib/db/schema';
import { dailyVisitorHash } from '@/lib/hash';
import { clientIp, deviceType, isBot, optedOut, referrerHost } from '@/lib/request';

const bodySchema = z.object({
  event: z.enum(PAGE_EVENTS).default('pageview'),
  path: z.string().max(200).startsWith('/').default('/'),
  referrer: z.string().max(500).optional(),
  w: z.number().int().min(0).max(10000).optional(),
});

const noContent = () => new NextResponse(null, { status: 204 });

/**
 * Privacy-friendly beacon (§11.3): no cookies, no raw IP, daily-salted visitor hash,
 * honours DNT / Sec-GPC and skips bots. `?event=cv_download` is also accepted.
 */
export async function POST(req: NextRequest) {
  const h = req.headers;
  const ua = h.get('user-agent');
  if (optedOut(h) || isBot(ua)) return noContent();
  const db = getDb();
  if (!db) return noContent();

  let json: unknown = {};
  try {
    json = await req.json();
  } catch {
    /* empty body is fine */
  }
  const queryEvent = req.nextUrl.searchParams.get('event');
  const parsed = bodySchema.safeParse({
    ...(json as object),
    ...(queryEvent ? { event: queryEvent } : {}),
  });
  if (!parsed.success) return NextResponse.json({ error: 'bad request' }, { status: 400 });
  const { event, path, referrer, w } = parsed.data;
  if (path.startsWith('/admin') || path.startsWith('/api')) return noContent();

  const locale = /^\/(en|de)(\/|$)/.exec(path)?.[1] ?? null;
  const country = h.get('x-vercel-ip-country');
  try {
    await db.insert(schema.pageViews).values({
      event,
      path: path.split('?')[0].split('#')[0],
      locale,
      referrerHost: referrerHost(referrer, h.get('host')),
      country: country && /^[A-Z]{2}$/.test(country) ? country : null,
      device: deviceType(ua ?? '', w),
      visitorHash: dailyVisitorHash(clientIp(h), ua ?? ''),
    });
  } catch (e) {
    console.error('[track] insert failed', e instanceof Error ? e.message : e);
  }
  return noContent();
}

export const GET = POST;
