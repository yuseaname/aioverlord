import type { Metadata } from 'next';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Card } from '@/components/ui/Card';
import { Tabs } from '@/components/ui/Tabs';
import { SITE_NAME, SITE_URL } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'How to Play',
  description: 'Learn the rules of Story Mode without pressure.',
  alternates: { canonical: `${SITE_URL}/how-to-play` },
  openGraph: {
    title: `${SITE_NAME} - How to Play`,
    description: 'Learn the rules of Story Mode without pressure.',
    url: `${SITE_URL}/how-to-play`,
    images: ['/og-default.svg'],
  },
};

export default function HowToPlayPage() {
  return (
    <div className="space-y-10">
      <SectionHeading
        eyebrow="How to Play"
        title="Curiosity-first. No penalties."
        subtitle="You are the Wanderer. The guide is supportive, not strict."
      />
      <div className="grid gap-6 md:grid-cols-3">
        {[
          {
            title: 'No deadlines',
            copy: 'Progress is tracked, but never weaponized. The forest waits for you.',
          },
          {
            title: 'Small wins only',
            copy: 'Every chapter ends with a single, doable action.',
          },
          {
            title: 'Guest mode',
            copy: 'No account needed. Your progress lives safely in your browser.',
          },
        ].map((item) => (
          <Card key={item.title} title={item.title}>
            {item.copy}
          </Card>
        ))}
      </div>

      <Tabs
        tabs={[
          {
            id: 'architect',
            label: 'Architect',
            content:
              'Architect nudges feel like step-by-step checklists. Pick this when you want clarity and order.',
          },
          {
            id: 'explorer',
            label: 'Explorer',
            content:
              'Explorer nudges feel like experiments. Pick this when you want a fast, scrappy push.',
          },
        ]}
      />
    </div>
  );
}
