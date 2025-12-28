import type { ReactNode } from 'react';
import { clsx } from 'clsx';

type GateProps = {
  title: string;
  subtitle?: string;
  children?: ReactNode;
  className?: string;
};

export function Gate({ title, subtitle, children, className }: GateProps) {
  return (
    <div
      className={clsx(
        'relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 via-transparent to-black/40 p-8',
        className,
      )}
    >
      <div className="absolute inset-0 opacity-30">
        <div className="absolute left-10 top-12 h-16 w-16 rounded-full border border-[var(--accent)]/40" />
        <div className="absolute right-10 bottom-10 h-20 w-20 rounded-full border border-[var(--accent2)]/40" />
      </div>
      <div className="relative">
        <p className="text-xs uppercase tracking-[0.3em] text-[var(--muted)]">Locked Gate</p>
        <h2 className="mt-3 text-2xl font-semibold text-white">{title}</h2>
        {subtitle ? <p className="mt-2 text-sm text-[var(--muted)]">{subtitle}</p> : null}
        {children ? <div className="mt-6">{children}</div> : null}
      </div>
    </div>
  );
}
