'use client';

import { useSyncExternalStore } from 'react';
import { decodeContact } from '@/lib/obfuscate';

const subscribe = () => () => {};

/** Assembles an obfuscated email / phone in the browser and renders a mailto: / tel: link. */
export function ContactReveal({
  token,
  kind,
  fallback,
  className,
}: {
  token: string;
  kind: 'email' | 'phone';
  fallback: string;
  className?: string;
}) {
  // Server snapshot is empty, so the real value never appears in the HTML.
  const value = useSyncExternalStore(
    subscribe,
    () => decodeContact(token),
    () => '',
  );
  if (!token) return <span className="text-muted">—</span>; // not configured (env var missing)
  if (!value) return <span className="text-muted">[{fallback}]</span>;
  const href = kind === 'email' ? `mailto:${value}` : `tel:${value.replace(/\s+/g, '')}`;
  return (
    <a href={href} className={className ?? 'link'}>
      {value}
    </a>
  );
}
