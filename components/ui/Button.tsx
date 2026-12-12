import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from './cn';

type Variant = 'primary' | 'secondary' | 'ghost';

type Common = { variant?: Variant; className?: string; children: ReactNode };
type AsLink = Common & { href: string } & Omit<
    AnchorHTMLAttributes<HTMLAnchorElement>,
    'className'
  >;
type AsButton = Common & { href?: undefined } & Omit<
    ButtonHTMLAttributes<HTMLButtonElement>,
    'className'
  >;

/** Arcade-style button. Renders an <a> when `href` is set, otherwise a <button>. */
export function Button(props: AsLink | AsButton) {
  const { variant = 'primary', className, children, ...rest } = props;
  const classes = cn('btn', `btn-${variant}`, className);
  if (typeof rest.href === 'string') {
    return (
      <a className={classes} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {children}
      </a>
    );
  }
  const btn = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type={btn.type ?? 'button'} className={classes} {...btn}>
      {children}
    </button>
  );
}
