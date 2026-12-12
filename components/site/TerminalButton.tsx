'use client';

export const OPEN_TERMINAL_EVENT = 'rnrc:terminal-open';

export function openTerminal() {
  window.dispatchEvent(new CustomEvent(OPEN_TERMINAL_EVENT));
}

export function TerminalButton({ label, short }: { label: string; short: string }) {
  return (
    <button
      type="button"
      onClick={openTerminal}
      aria-label={label}
      title={`${label} (⌘K / /)`}
      aria-haspopup="dialog"
      className="btn btn-ghost h-9 gap-1.5 px-2"
    >
      <span aria-hidden="true" className="text-accent-ink">
        &gt;_
      </span>
      <span className="hidden 2xl:inline">{short}</span>
      <kbd className="border-line text-muted hidden border px-1 text-[0.7rem] sm:inline">⌘K</kbd>
    </button>
  );
}

/** A "PRESS START" style button that opens the terminal; without JS it is a plain link. */
export function TerminalLink({
  href,
  children,
  className,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={className}
      aria-haspopup="dialog"
      onClick={(e) => {
        e.preventDefault();
        openTerminal();
      }}
    >
      {children}
    </a>
  );
}
