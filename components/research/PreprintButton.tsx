'use client';

import { useLocale } from 'next-intl';

export const PREFILL_EVENT = 'rnrc:contact-prefill';

/** "Preprint on request": jumps to the contact form with the subject prefilled (§7 R1). */
export function PreprintButton({ subject, label }: { subject: string; label: string }) {
  const locale = useLocale();
  return (
    <a
      href={`/${locale}?subject=${encodeURIComponent(subject)}#contact`}
      className="btn btn-primary"
      onClick={(e) => {
        if (!document.getElementById('contact')) return; // not on the home page: follow the link
        e.preventDefault();
        window.dispatchEvent(new CustomEvent(PREFILL_EVENT, { detail: { subject } }));
        const target = document.getElementById('contact');
        target?.scrollIntoView({
          behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
        });
        history.replaceState(null, '', '#contact');
        window.setTimeout(
          () => document.getElementById('cf-message')?.focus({ preventScroll: true }),
          500,
        );
      }}
    >
      {label} ▸
    </a>
  );
}
