/** Helpers to read request metadata without storing anything identifying. */
type HeaderBag = { get(name: string): string | null };

export function clientIp(h: HeaderBag): string {
  const fwd = h.get('x-forwarded-for');
  if (fwd) return fwd.split(',')[0].trim();
  return h.get('x-real-ip') ?? '0.0.0.0';
}

const BOT_RE =
  /bot|crawl|spider|slurp|bingpreview|facebookexternalhit|embedly|quora link|whatsapp|telegram|discord|preview|lighthouse|pagespeed|headless|curl|wget|python-requests|httpclient|axios|go-http|java\/|monitor|uptime/i;

export function isBot(userAgent: string | null): boolean {
  return !userAgent || BOT_RE.test(userAgent);
}

/** Do Not Track / Global Privacy Control */
export function optedOut(h: HeaderBag): boolean {
  return h.get('dnt') === '1' || h.get('sec-gpc') === '1';
}

export function deviceType(userAgent: string, width?: number): 'mobile' | 'tablet' | 'desktop' {
  if (typeof width === 'number' && width > 0)
    return width < 640 ? 'mobile' : width < 1024 ? 'tablet' : 'desktop';
  if (/ipad|tablet/i.test(userAgent)) return 'tablet';
  if (/mobi|android|iphone/i.test(userAgent)) return 'mobile';
  return 'desktop';
}

export function referrerHost(referrer: string | undefined, ownHost: string | null): string | null {
  if (!referrer) return null;
  try {
    const host = new URL(referrer).hostname.replace(/^www\./, '').slice(0, 120);
    if (!host || (ownHost && host === ownHost.replace(/^www\./, '').split(':')[0])) return null;
    return host;
  } catch {
    return null;
  }
}
