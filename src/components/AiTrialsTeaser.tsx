'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';

export function AiTrialsTeaser() {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-3xl border border-white/10 bg-black/40 p-6">
      <h3 className="text-lg font-semibold text-white">AI Trials (Coming Soon)</h3>
      <p className="mt-2 text-sm text-[var(--muted)]">
        The Overlord trials are narrative simulations. They are locked during beta.
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <Button variant="secondary" disabled>
          AI Trials Locked
        </Button>
        <Button variant="ghost" onClick={() => setOpen(true)}>
          View requirements
        </Button>
      </div>
      <Modal isOpen={open} onClose={() => setOpen(false)} title="Trials locked">
        The trials open after time, exploration, and a few brave choices. Keep walking the paths.
      </Modal>
    </div>
  );
}
