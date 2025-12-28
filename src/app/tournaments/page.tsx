import type { Metadata } from 'next';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Card } from '@/components/ui/Card';
import { EmailCapture } from '@/components/EmailCapture';
import { SITE_NAME, SITE_URL } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Tournaments',
  description: 'Future competitive quests and seasonal challenges.',
  alternates: { canonical: `${SITE_URL}/tournaments` },
  openGraph: {
    title: `${SITE_NAME} - Tournaments`,
    description: 'Future competitive quests and seasonal challenges.',
    url: `${SITE_URL}/tournaments`,
    images: ['/og-default.svg'],
  },
};

export default function TournamentsPage() {
  return (
    <div className="space-y-10">
      <SectionHeading
        eyebrow="Tournaments"
        title="Seasonal challenges are brewing."
        subtitle="We will host time-limited quests that reward creativity, not grind."
      />
      <Card title="Join the waitlist">
        Add your email and we will ping you when tournaments open. This stays in your browser for now.
      </Card>
      <EmailCapture storageKey="litwd.tournaments.waitlist" />
    </div>
  );
}
