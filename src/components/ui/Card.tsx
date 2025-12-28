import { clsx } from 'clsx';
import type { ReactNode } from 'react';

type CardProps = {
  title?: string;
  eyebrow?: string;
  children: ReactNode;
  className?: string;
};

export function Card({ title, eyebrow, children, className }: CardProps) {
  return (
    <div className={clsx('rounded-2xl border border-white/10 bg-[var(--card)] p-6', className)}>
      {eyebrow ? <p className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">{eyebrow}</p> : null}
      {title ? <h3 className="mt-2 text-lg font-semibold text-white">{title}</h3> : null}
      <div className="mt-3 text-sm text-[var(--muted)]">{children}</div>
    </div>
  );
}
