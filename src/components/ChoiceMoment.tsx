'use client';

import { useState } from 'react';
import { recordChoice } from '@/lib/progress';
import { Button } from '@/components/ui/Button';
import { Toast } from '@/components/ui/Toast';

type ChoiceMomentProps = {
  title?: string;
  description?: string;
};

export function ChoiceMoment({
  title = 'Choose your next step',
  description = 'The forest shifts based on your intent. Architect leans structured; Explorer leans experimental.',
}: ChoiceMomentProps) {
  const [toast, setToast] = useState<string | null>(null);

  return (
    <div className="rounded-2xl border border-white/10 bg-black/40 p-6">
      <h3 className="text-lg font-semibold text-white">{title}</h3>
      <p className="mt-2 text-sm text-[var(--muted)]">{description}</p>
      <div className="mt-4 flex flex-col gap-3 md:flex-row">
        <Button
          variant="secondary"
          onClick={() => {
            recordChoice('architect');
            setToast('Architect path recorded.');
          }}
        >
          Light Path - Architect
        </Button>
        <Button
          variant="ghost"
          onClick={() => {
            recordChoice('explorer');
            setToast('Explorer path recorded.');
          }}
        >
          Explorer Path - Recluse
        </Button>
      </div>
      {toast ? <Toast message={toast} onClose={() => setToast(null)} tone="success" /> : null}
    </div>
  );
}
