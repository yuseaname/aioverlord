import type { Metadata } from 'next';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Card } from '@/components/ui/Card';
import { EmailCapture } from '@/components/EmailCapture';
import { SITE_NAME, SITE_URL } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Community',
  description: 'Gather around the digital campfire.',
  alternates: { canonical: `${SITE_URL}/community` },
  openGraph: {
    title: `${SITE_NAME} - Community`,
    description: 'Gather around the digital campfire.',
    url: `${SITE_URL}/community`,
    images: ['/og-default.svg'],
  },
};

export default function CommunityPage() {
  return (
    <div className="space-y-10">
      <SectionHeading
        eyebrow="Community"
        title="The campfire is coming."
        subtitle="We are building a space for Wanderers to share paths, systems, and wins."
      />
      <Card title="Early access list">
        Drop your email to receive the first invite. Stored locally until we connect the backend.
      </Card>
      <EmailCapture storageKey="litwd.community.waitlist" />
    </div>
  );
}
