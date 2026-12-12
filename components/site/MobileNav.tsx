'use client';

import { useRef } from 'react';

export function MobileNav({
  label,
  links,
}: {
  label: string;
  links: { href: string; num: string; text: string }[];
}) {
  const ref = useRef<HTMLDetailsElement>(null);
  return (
    <details ref={ref} className="group relative min-[1480px]:hidden">
      <summary className="btn btn-ghost h-9 cursor-pointer list-none px-2 [&::-webkit-details-marker]:hidden">
        <span aria-hidden="true" className="font-pixel text-[0.7rem]">
          ≡
        </span>
        <span className="sr-only">{label}</span>
      </summary>
      <nav
        aria-label={label}
        className="border-line bg-bg fixed inset-x-0 top-11 z-40 border-b px-6 py-4"
      >
        <ol className="grid grid-cols-2 gap-x-6 gap-y-1">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => ref.current?.removeAttribute('open')}
                className="hover:text-accent-ink flex min-h-11 items-center gap-2 font-mono text-sm"
              >
                <span className="text-muted">{l.num}</span> {l.text}
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </details>
  );
}
