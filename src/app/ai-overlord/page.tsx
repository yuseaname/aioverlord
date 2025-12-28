import type { Metadata } from 'next';
import { Gate } from '@/components/ui/Gate';
import { Button } from '@/components/ui/Button';
import { ChoiceMoment } from '@/components/ChoiceMoment';
import { AiTrialsTeaser } from '@/components/AiTrialsTeaser';
import { SITE_NAME, SITE_URL } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'AI Overlord',
  description: 'The locked gate. Two paths. One twist.',
  alternates: { canonical: `${SITE_URL}/ai-overlord` },
  openGraph: {
    title: `${SITE_NAME} - AI Overlord`,
    description: 'The locked gate. Two paths. One twist.',
    url: `${SITE_URL}/ai-overlord`,
    images: ['/og-default.svg'],
  },
};

export default function AiOverlordPage() {
  return (
    <div className="space-y-10">
      <Gate
        title="The Overlord Gate"
        subtitle="Two paths lead to the same throne. The difference is how you walk there."
      >
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-black/40 p-4 text-sm text-[var(--muted)]">
            <h3 className="text-base font-semibold text-white">Light Overlord (Architect)</h3>
            <p className="mt-2">
              Structured. Calm. Precision systems that hum in the background.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-black/40 p-4 text-sm text-[var(--muted)]">
            <h3 className="text-base font-semibold text-white">Dark Overlord (Explorer/Recluse)</h3>
            <p className="mt-2">
              Scrappy. Experimental. The misunderstood rebel who rewrites the rules.
            </p>
          </div>
        </div>
        <div className="mt-6 rounded-2xl border border-white/10 bg-black/60 p-4 text-sm text-[var(--muted)]">
          Unlock conditions are vague on purpose: time, curiosity, and a few brave decisions.
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button variant="secondary" href="/play">
            Return to Story Mode
          </Button>
          <Button variant="ghost" href="/tools">
            Visit the Workshop
          </Button>
        </div>
      </Gate>
      <AiTrialsTeaser />
      <ChoiceMoment title="Choose a leaning before the gate opens" />
    </div>
  );
}
