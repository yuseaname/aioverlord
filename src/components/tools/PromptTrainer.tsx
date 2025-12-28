'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';

export function PromptTrainer() {
  const [prompt, setPrompt] = useState('');
  const [improved, setImproved] = useState<string | null>(null);

  const improvePrompt = () => {
    const template = [
      'Role: You are a senior strategist.',
      `Goal: ${prompt || 'Describe your objective.'}`,
      'Context: This is for a Story Mode beta. Keep the answer concise.',
      'Constraints: Provide 3 steps, each with a measurable action.',
      'Tone: Cinematic, supportive, NES adventure energy.',
    ].join('\n');
    setImproved(template);
  };

  return (
    <div className="rounded-3xl border border-white/10 bg-black/40 p-6">
      <h3 className="text-lg font-semibold text-white">Prompt Literacy Trainer</h3>
      <p className="mt-2 text-sm text-[var(--muted)]">
        Learn better prompts using heuristics, not a live LLM.
      </p>
      <textarea
        className="mt-4 h-32 w-full rounded-2xl border border-white/10 bg-black/40 p-3 text-sm text-white"
        value={prompt}
        onChange={(event) => setPrompt(event.target.value)}
        placeholder="Draft a rough prompt here..."
      />
      <Button className="mt-3" variant="secondary" onClick={improvePrompt}>
        Improve prompt
      </Button>
      {improved ? (
        <pre className="mt-4 whitespace-pre-wrap rounded-2xl border border-white/10 bg-black/30 p-4 text-xs text-[var(--muted)]">
          {improved}
        </pre>
      ) : null}
    </div>
  );
}
