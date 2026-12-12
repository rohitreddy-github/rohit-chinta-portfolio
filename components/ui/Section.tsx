import type { ReactNode } from 'react';
import { cn } from './cn';

/** A page "stage": hairline top rule with + crosshair marks at the grid corners. */
export function Section({
  id,
  labelledBy,
  children,
  className,
}: {
  id: string;
  labelledBy?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn('stage-section py-20 md:py-28', className)}
    >
      <div className="wrap">
        <div className="xh-frame pt-12 md:pt-16">
          <span className="xh xh-tl" aria-hidden="true" />
          <span className="xh xh-tr" aria-hidden="true" />
          {children}
        </div>
      </div>
    </section>
  );
}
