'use client';

import { useEffect, useState } from 'react';

type ToastProps = {
  message: string;
  tone?: 'success' | 'neutral';
  onClose?: () => void;
  duration?: number;
};

export function Toast({ message, tone = 'neutral', onClose, duration = 2600 }: ToastProps) {
  const [open, setOpen] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setOpen(false);
      onClose?.();
    }, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  if (!open) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 rounded-2xl border border-white/10 bg-black/80 px-4 py-3 text-sm text-white shadow-lg">
      <span className={tone === 'success' ? 'text-[var(--success)]' : ''}>{message}</span>
    </div>
  );
}
