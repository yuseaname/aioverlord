import type { Metadata } from 'next';
import { RoadmapBuilder } from '@/components/tools/RoadmapBuilder';
import { PromptTrainer } from '@/components/tools/PromptTrainer';
import { PathCompass } from '@/components/tools/PathCompass';
import { AiTrials } from '@/components/tools/AiTrials';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SITE_NAME, SITE_URL } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Tools',
  description: 'Workshop tools that feel AI-like without live AI calls.',
  alternates: { canonical: `${SITE_URL}/tools` },
  openGraph: {
    title: `${SITE_NAME} - Tools`,
    description: 'Workshop tools that feel AI-like without live AI calls.',
    url: `${SITE_URL}/tools`,
    images: ['/og-default.svg'],
  },
};

export default function ToolsPage() {
  return (
    <div className="space-y-10">
      <SectionHeading
        eyebrow="Workshop"
        title="Tools that feel like magic, powered by templates."
        subtitle="These are offline helpers. Real AI trials unlock later."
      />
      <div className="grid gap-6 lg:grid-cols-3">
        <RoadmapBuilder />
        <PromptTrainer />
        <PathCompass />
      </div>
      <AiTrials />
    </div>
  );
}
