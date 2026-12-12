'use client';

export const PREFILL_EVENT = 'rnrc:contact-prefill';

/** "Preprint on request": jumps to the contact form with the subject prefilled (§7 R1). */
export function PreprintButton({ subject, label }: { subject: string; label: string }) {
  return (
    <a
      href={`?subject=${encodeURIComponent(subject)}#contact`}
      className="btn btn-primary"
      onClick={(e) => {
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
