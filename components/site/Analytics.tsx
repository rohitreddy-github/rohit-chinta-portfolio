'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { track } from '@/lib/track-client';

/** Self-hosted page-view beacon + CV download counting for any [data-track="cv_download"] link. */
export function PageAnalytics() {
  const pathname = usePathname();

  useEffect(() => {
    track('pageview', pathname);
  }, [pathname]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest?.('[data-track="cv_download"]');
      if (el) track('cv_download');
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return null;
}
