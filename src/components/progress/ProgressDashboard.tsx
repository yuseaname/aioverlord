'use client';

import { useMemo, useState } from 'react';
import { recordChoice, setProgress, unlockBadge } from '@/lib/progress';
import { useProgress } from '@/lib/useProgress';
import { Badge } from '@/components/ui/Badge';
import { ProgressRing } from '@/components/ui/ProgressRing';
import { Button } from '@/components/ui/Button';
import { Toast } from '@/components/ui/Toast';

const badgeCatalog = [
  { id: 'three-posts', label: '3 Posts Read' },
  { id: 'three-days', label: '3 Days Adventured' },
  { id: 'two-paths', label: '2 Paths Explored' },
];

export function ProgressDashboard() {
  const progress = useProgress();
  const [toast, setToast] = useState<string | null>(null);
  const [importValue, setImportValue] = useState('');

  const architectPercent = useMemo(() => {
    const total = progress.architectScore + progress.explorerScore;
    return total === 0 ? 50 : Math.round((progress.architectScore / total) * 100);
  }, [progress.architectScore, progress.explorerScore]);

  const explorerPercent = 100 - architectPercent;

  const handleExport = async () => {
    const data = JSON.stringify(progress, null, 2);
    await navigator.clipboard.writeText(data);
    setToast('Progress copied to clipboard.');
  };

  const handleImport = () => {
    try {
      const parsed = JSON.parse(importValue);
      setProgress(parsed);
      setToast('Progress imported.');
    } catch {
      setToast('Import failed. Check the JSON.');
    }
  };

  const unlockStoryBadges = () => {
    if (progress.postsRead >= 3) unlockBadge('three-posts');
    if (progress.activeDays >= 3) unlockBadge('three-days');
    if (progress.pathsExplored.length >= 2) unlockBadge('two-paths');
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
      <div className="rounded-3xl border border-white/10 bg-black/40 p-6">
        <p className="text-xs uppercase tracking-[0.3em] text-[var(--muted)]">Progress Log</p>
        <h2 className="mt-3 text-2xl font-semibold text-white">The Wanderer&#39;s Phone</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-[var(--card)] p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">Friendly Streak</p>
            <p className="mt-2 text-3xl font-semibold text-white">{progress.activeDays}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[var(--card)] p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">Chapters Unlocked</p>
            <p className="mt-2 text-3xl font-semibold text-white">{progress.chaptersUnlocked}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[var(--card)] p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">Paths Explored</p>
            <p className="mt-2 text-3xl font-semibold text-white">{progress.pathsExplored.length}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[var(--card)] p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">Posts Read</p>
            <p className="mt-2 text-3xl font-semibold text-white">{progress.postsRead}</p>
          </div>
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-5">
          <ProgressRing value={architectPercent} label="Architect" />
          <ProgressRing value={explorerPercent} label="Explorer" />
          <div>
            <p className="text-sm text-[var(--muted)]">Nudges are soft. Choose based on mood.</p>
            <div className="mt-3 flex gap-2">
              <Button
                variant="secondary"
                onClick={() => {
                  recordChoice('architect');
                }}
              >
                Lean Architect
              </Button>
              <Button
                variant="ghost"
                onClick={() => {
                  recordChoice('explorer');
                }}
              >
                Lean Explorer
              </Button>
            </div>
          </div>
        </div>
        <div className="mt-6 rounded-2xl border border-white/10 bg-black/40 p-4">
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">Badges</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {badgeCatalog.map((badge) => (
              <Badge
                key={badge.id}
                tone={progress.badges.includes(badge.id) ? 'success' : 'accent'}
                className="opacity-90"
              >
                {badge.label}
              </Badge>
            ))}
          </div>
          <Button className="mt-4" variant="secondary" onClick={unlockStoryBadges}>
            Sync badges
          </Button>
        </div>
      </div>

      <div className="rounded-3xl border border-white/10 bg-black/40 p-6">
        <p className="text-xs uppercase tracking-[0.3em] text-[var(--muted)]">Beta Tools</p>
        <h3 className="mt-3 text-xl font-semibold text-white">Export / Import</h3>
        <p className="mt-2 text-sm text-[var(--muted)]">
          Share your progress with a friend or migrate between devices.
        </p>
        <div className="mt-4 space-y-3">
          <textarea
            className="h-40 w-full rounded-2xl border border-white/10 bg-black/30 p-3 text-xs text-white/80"
            placeholder="Paste progress JSON here"
            value={importValue}
            onChange={(event) => setImportValue(event.target.value)}
          />
          <div className="flex flex-wrap gap-2">
            <Button variant="secondary" onClick={handleExport}>
              Copy progress JSON
            </Button>
            <Button variant="ghost" onClick={handleImport}>
              Import JSON
            </Button>
          </div>
        </div>
      </div>
      {toast ? <Toast message={toast} onClose={() => setToast(null)} /> : null}
    </div>
  );
}
