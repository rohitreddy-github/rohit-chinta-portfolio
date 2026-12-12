'use client';

export type TrackEvent = 'pageview' | 'cv_download' | 'terminal_cmd' | 'contact_submit';

/** Fire-and-forget beacon to /api/track (no cookies; the server honours DNT / GPC). */
export function track(event: TrackEvent, path?: string) {
  try {
    if (
      navigator.doNotTrack === '1' ||
      (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl
    )
      return;
    const body = JSON.stringify({
      event,
      path: path ?? window.location.pathname,
      referrer: document.referrer || '',
      w: window.innerWidth,
    });
    const blob = new Blob([body], { type: 'application/json' });
    if (!navigator.sendBeacon?.('/api/track', blob)) {
      void fetch('/api/track', {
        method: 'POST',
        body,
        keepalive: true,
        headers: { 'content-type': 'application/json' },
      }).catch(() => {});
    }
  } catch {
    /* tracking must never break the page */
  }
}
