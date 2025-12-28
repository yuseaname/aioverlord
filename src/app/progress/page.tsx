import type { Metadata } from 'next';
import { ProgressDashboard } from '@/components/progress/ProgressDashboard';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SITE_NAME, SITE_URL } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Progress',
  description: 'Track your Story Mode progress in a phone-like dashboard.',
  alternates: { canonical: `${SITE_URL}/progress` },
  openGraph: {
    title: `${SITE_NAME} - Progress`,
    description: 'Track your Story Mode progress in a phone-like dashboard.',
    url: `${SITE_URL}/progress`,
    images: ['/og-default.svg'],
  },
};

export default function ProgressPage() {
  return (
    <div className="space-y-10">
      <SectionHeading
        eyebrow="Progress"
        title="Your Wanderer log"
        subtitle="Guest mode. Local progress. No pressure."
      />
      <ProgressDashboard />
    </div>
  );
}
