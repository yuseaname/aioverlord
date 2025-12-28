'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';

export function AiTrials() {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-3xl border border-white/10 bg-black/40 p-6">
      <h3 className="text-lg font-semibold text-white">AI Trials (Coming Soon)</h3>
      <p className="mt-2 text-sm text-[var(--muted)]">
        These trials will include narrative AI simulations, but no live AI runs in beta.
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <Button variant="secondary" disabled>
          AI Trials Locked
        </Button>
        <Button variant="ghost" onClick={() => setOpen(true)}>
          Why locked?
        </Button>
        <Button variant="ghost" href="/ai-overlord">
          Visit the Overlord Gate
        </Button>
      </div>
      <Modal isOpen={open} onClose={() => setOpen(false)} title="AI Trials are locked">
        The trials will open once we finish the beta systems and ethical testing. For now, explore
        the workshop tools and story chapters.
      </Modal>
    </div>
  );
}
