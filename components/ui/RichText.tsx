import { Fragment, type ReactNode } from 'react';

/** Renders a tiny subset of inline markdown used in /content: **bold**, *italic*, `code`. */
export function RichText({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  const re = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(<Fragment key={i++}>{text.slice(last, m.index)}</Fragment>);
    const tok = m[0];
    if (tok.startsWith('**'))
      parts.push(
        <strong key={i++} className="text-fg font-medium">
          {tok.slice(2, -2)}
        </strong>,
      );
    else if (tok.startsWith('`'))
      parts.push(
        <code key={i++} className="text-accent-ink font-mono text-[0.9em]">
          {tok.slice(1, -1)}
        </code>,
      );
    else parts.push(<em key={i++}>{tok.slice(1, -1)}</em>);
    last = m.index + tok.length;
  }
  if (last < text.length) parts.push(<Fragment key={i++}>{text.slice(last)}</Fragment>);
  return <>{parts}</>;
}
