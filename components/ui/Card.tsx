import type { ReactNode } from 'react';
import { cn } from './cn';

export function Card({
  label,
  className,
  children,
  as: Tag = 'article',
  id,
}: {
  label?: string;
  className?: string;
  children: ReactNode;
  as?: 'article' | 'div' | 'li';
  id?: string;
}) {
  return (
    <Tag id={id} className={cn('card', className)}>
      {label ? (
        <span className="card-label text-hud" aria-hidden="true">
          {label}
        </span>
      ) : null}
      {children}
    </Tag>
  );
}
