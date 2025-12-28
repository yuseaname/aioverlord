'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';

export function RoadmapBuilder() {
  const [goal, setGoal] = useState('');
  const [timeline, setTimeline] = useState('4 weeks');
  const [hours, setHours] = useState('3');
  const [result, setResult] = useState<string | null>(null);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const plan = [
      `Week 1: Map the landscape for "${goal}". Identify one blocker and one quick win.`,
      `Week 2: Build a tiny prototype in ${hours} hours/week. Document the steps.`,
      `Week 3: Share your progress publicly and gather feedback from 3 people.`,
      `Week 4: Ship the version you can maintain in ${timeline}.`,
    ];
    setResult(plan.join('\n'));
  };

  return (
    <div className="rounded-3xl border border-white/10 bg-black/40 p-6">
      <h3 className="text-lg font-semibold text-white">Roadmap Builder</h3>
      <p className="mt-2 text-sm text-[var(--muted)]">
        Generate a lightweight plan using local templates. No AI calls.
      </p>
      <form onSubmit={handleSubmit} className="mt-4 grid gap-3 text-sm">
        <input
          value={goal}
          onChange={(event) => setGoal(event.target.value)}
          placeholder="Goal (ex: launch a portfolio site)"
          className="rounded-xl border border-white/10 bg-black/40 px-4 py-2 text-white"
          required
        />
        <div className="grid gap-3 md:grid-cols-2">
          <input
            value={timeline}
            onChange={(event) => setTimeline(event.target.value)}
            placeholder="Timeline (ex: 4 weeks)"
            className="rounded-xl border border-white/10 bg-black/40 px-4 py-2 text-white"
          />
          <input
            value={hours}
            onChange={(event) => setHours(event.target.value)}
            placeholder="Hours per week"
            className="rounded-xl border border-white/10 bg-black/40 px-4 py-2 text-white"
          />
        </div>
        <Button type="submit" variant="secondary">
          Build roadmap
        </Button>
      </form>
      {result ? (
        <pre className="mt-4 whitespace-pre-wrap rounded-2xl border border-white/10 bg-black/30 p-4 text-xs text-[var(--muted)]">
          {result}
        </pre>
      ) : null}
    </div>
  );
}
