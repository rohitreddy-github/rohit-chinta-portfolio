import type { ReactNode } from 'react';
import { cn } from './cn';

export function TerminalWindow({
  title,
  children,
  className,
  bodyClassName,
}: {
  title: string;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
}) {
  return (
    <div className={cn('term', className)}>
      <div className="term-bar">
        <span className="term-btns" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="truncate">{title}</span>
      </div>
      <div className={cn('term-body', bodyClassName)}>{children}</div>
    </div>
  );
}

export function Prompt({
  cmd,
  path = '~',
  cursor,
}: {
  cmd?: string;
  path?: string;
  cursor?: boolean;
}) {
  return (
    <p className={cn(cursor && 'cursor')}>
      <span className="prompt">rohit@srm-ap:{path}$</span> {cmd}
    </p>
  );
}
