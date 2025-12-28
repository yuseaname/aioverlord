'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { PATHS } from '@/lib/paths';

const questions = [
  {
    id: 'goal',
    label: 'What feels most exciting right now?',
    options: ['Shipping a site', 'Growing traffic', 'Automating tasks', 'Publishing consistently', 'Affiliate income'],
  },
  {
    id: 'style',
    label: 'How do you like to work?',
    options: ['Design-focused', 'Research-heavy', 'Systems-first', 'Story-driven', 'Comparison-driven'],
  },
];

export function PathCompass() {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [result, setResult] = useState<string | null>(null);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const score = answers.goal ?? '';
    const pathMap: Record<string, string> = {
      'Shipping a site': 'web-builder',
      'Growing traffic': 'seo-explorer',
      'Automating tasks': 'automation-tinkerer',
      'Publishing consistently': 'content-systems',
      'Affiliate income': 'affiliate-architect',
    };
    const slug = pathMap[score] || 'web-builder';
    const path = PATHS.find((item) => item.slug === slug);
    setResult(path ? `${path.title}: ${path.summary}` : 'Choose any path to begin.');
  };

  return (
    <div className="rounded-3xl border border-white/10 bg-black/40 p-6">
      <h3 className="text-lg font-semibold text-white">Path Compass</h3>
      <p className="mt-2 text-sm text-[var(--muted)]">
        Answer a few questions and get a suggested path.
      </p>
      <form onSubmit={handleSubmit} className="mt-4 space-y-4 text-sm text-[var(--muted)]">
        {questions.map((question) => (
          <div key={question.id} className="space-y-2">
            <p className="text-white">{question.label}</p>
            <div className="flex flex-wrap gap-2">
              {question.options.map((option) => (
                <button
                  key={option}
                  type="button"
                  className={`rounded-full border px-3 py-1 text-xs uppercase tracking-[0.2em] ${
                    answers[question.id] === option
                      ? 'border-[var(--accent)]/60 text-[var(--accent)]'
                      : 'border-white/10 text-[var(--muted)]'
                  }`}
                  onClick={() => setAnswers((prev) => ({ ...prev, [question.id]: option }))}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        ))}
        <Button type="submit" variant="secondary">
          Reveal my path
        </Button>
      </form>
      {result ? (
        <div className="mt-4 rounded-2xl border border-white/10 bg-black/30 p-4 text-sm text-white">
          {result}
        </div>
      ) : null}
    </div>
  );
}
