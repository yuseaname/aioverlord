'use client';

import { useState } from 'react';
import { clsx } from 'clsx';

type TabsProps = {
  tabs: { id: string; label: string; content: React.ReactNode }[];
};

export function Tabs({ tabs }: TabsProps) {
  const [active, setActive] = useState(tabs[0]?.id ?? '');

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={clsx(
              'rounded-full border px-4 py-2 text-xs uppercase tracking-[0.2em] transition',
              active === tab.id
                ? 'border-[var(--accent)]/60 text-[var(--accent)]'
                : 'border-white/10 text-[var(--muted)] hover:border-white/30',
            )}
            onClick={() => setActive(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="mt-4 rounded-2xl border border-white/10 bg-black/30 p-5 text-sm text-[var(--muted)]">
        {tabs.find((tab) => tab.id === active)?.content}
      </div>
    </div>
  );
}
