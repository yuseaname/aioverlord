import { clsx } from 'clsx';
import type { ReactNode } from 'react';

type BadgeProps = {
  children: ReactNode;
  tone?: 'accent' | 'amber' | 'success';
  className?: string;
};

const tones: Record<NonNullable<BadgeProps['tone']>, string> = {
  accent: 'border-[var(--accent)]/30 text-[var(--accent)]',
  amber: 'border-[var(--accent2)]/30 text-[var(--accent2)]',
  success: 'border-[var(--success)]/30 text-[var(--success)]',
};

export function Badge({ children, tone = 'accent', className }: BadgeProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em]',
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
