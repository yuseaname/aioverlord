import Link from 'next/link';
import { clsx } from 'clsx';
import type { ComponentProps, ReactNode } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';

type ButtonProps = ComponentProps<'button'> & {
  variant?: ButtonVariant;
  asChild?: boolean;
  href?: string;
  icon?: ReactNode;
};

const base =
  'inline-flex items-center justify-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)] disabled:cursor-not-allowed disabled:opacity-50';
const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-[var(--accent)] text-black shadow-[0_0_18px_rgba(62,231,255,0.35)] hover:translate-y-[-1px] hover:shadow-[0_0_24px_rgba(62,231,255,0.45)]',
  secondary:
    'bg-white/10 text-white border border-white/20 hover:border-white/40 hover:bg-white/15',
  ghost: 'text-[var(--accent)] hover:bg-white/10',
};

export function Button({
  variant = 'primary',
  asChild,
  href,
  icon,
  className,
  children,
  ...props
}: ButtonProps) {
  const classes = clsx(base, variants[variant], className);

  if (href) {
    return (
      <Link href={href} className={classes}>
        {icon}
        {children}
      </Link>
    );
  }

  if (asChild) {
    return (
      <span className={classes}>
        {icon}
        {children}
      </span>
    );
  }

  return (
    <button className={classes} {...props}>
      {icon}
      {children}
    </button>
  );
}
