import type { Metadata } from 'next';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Card } from '@/components/ui/Card';
import { SITE_NAME, SITE_URL } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'About',
  description: 'Founder story and mission behind Lost in the Woods Digital.',
  alternates: { canonical: `${SITE_URL}/about` },
  openGraph: {
    title: `${SITE_NAME} - About`,
    description: 'Founder story and mission behind Lost in the Woods Digital.',
    url: `${SITE_URL}/about`,
    images: ['/og-default.svg'],
  },
};

export default function AboutPage() {
  return (
    <div className="space-y-10">
      <SectionHeading
        eyebrow="About"
        title="We did not know this either."
        subtitle="AI helped us build this forest so no one has to feel behind."
      />
      <div className="grid gap-6 md:grid-cols-2">
        <Card title="Founder story">
          We were lost in tabs, prompts, and hustle culture. AI did not fix it alone, but it helped
          us build a map. This story mode is that map, shared openly.
        </Card>
        <Card title="Mission">
          Help everyday builders step into the digital realm with confidence. Plant a seed now, grow
          the paths later. No gatekeeping, no performative grind.
        </Card>
        <Card title="Promise">
          We will always keep a free, guest-first path open. The forest belongs to the Wanderers.
        </Card>
        <Card title="What comes next">
          Live AI trials, cooperative quests, and tools that feel like magic without stealing your
          agency.
        </Card>
      </div>
    </div>
  );
}
