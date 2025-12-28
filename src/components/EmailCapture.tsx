'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Toast } from '@/components/ui/Toast';

type EmailCaptureProps = {
  storageKey: string;
};

export function EmailCapture({ storageKey }: EmailCaptureProps) {
  const [email, setEmail] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!email) return;
    const existing = JSON.parse(localStorage.getItem(storageKey) || '[]') as string[];
    localStorage.setItem(storageKey, JSON.stringify([...existing, email]));
    setEmail('');
    setToast('Saved locally. We will only email when beta expansions launch.');
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 md:flex-row md:items-center">
      <input
        type="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="you@example.com"
        className="w-full rounded-full border border-white/10 bg-black/40 px-4 py-2 text-sm text-white"
        aria-label="Email address"
      />
      <Button type="submit" variant="secondary">
        Join the list
      </Button>
      {toast ? <Toast message={toast} onClose={() => setToast(null)} /> : null}
    </form>
  );
}
