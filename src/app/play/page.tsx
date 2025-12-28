import type { Metadata } from 'next';
import Image from 'next/image';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { MotionFade } from '@/components/MotionFade';
import { ChoiceMoment } from '@/components/ChoiceMoment';
import { StoryProgressUnlock } from '@/components/StoryProgressUnlock';
import { SITE_NAME, SITE_URL } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Play',
  description: 'Enter Story Mode, unlock chapters, and begin the Wanderer journey.',
  alternates: { canonical: `${SITE_URL}/play` },
  openGraph: {
    title: `${SITE_NAME} - Play`,
    description: 'Enter Story Mode, unlock chapters, and begin the Wanderer journey.',
    url: `${SITE_URL}/play`,
    images: ['/og-default.svg'],
  },
};

const chapters = [
  { id: 0, title: 'Chapter 0: The Phone Speaks', status: 'Unlocked' },
  { id: 1, title: 'Chapter 1: The Clearing', status: 'Unlocked' },
  { id: 2, title: 'Chapter 2: The Map Glitches', status: 'Unlocked' },
  { id: 3, title: 'Chapter 3: The First Path', status: 'Unlocked' },
];

export default function PlayPage() {
  return (
    <div className="space-y-10">
      <StoryProgressUnlock chapter={4} />
      <MotionFade>
        <h1 className="text-3xl font-semibold text-white md:text-4xl">Story Mode</h1>
        <p className="mt-3 text-sm text-[var(--muted)]">
          Chapter 0 begins now. Your phone is the guide. The forest is the system.
        </p>
      </MotionFade>

      <section className="grid gap-6 lg:grid-cols-[1.4fr_0.6fr]">
        <MotionFade>
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-black/40 p-6">
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl">
            <Image
              src="/images/intro-poster.svg"
              alt="Story mode intro poster"
              fill
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover"
              priority
            />
            </div>
            <p className="mt-4 text-sm text-[var(--muted)]">
              The intro video lives here later. For now, imagine the screen flickers and a calm voice
              says: &quot;Wanderer, you are not late. You are exactly on time.&quot;
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/paths">Explore a Path</Button>
              <Button variant="secondary" href="/play">
                Continue
              </Button>
              <Button variant="ghost" href="/play">
                Rewind
              </Button>
            </div>
          </div>
        </MotionFade>
        <MotionFade delay={0.1}>
          <Card title="Chapter Log" eyebrow="Unlocked">
            <ul className="mt-3 space-y-3 text-sm text-[var(--muted)]">
              {chapters.map((chapter) => (
                <li key={chapter.id} className="flex items-center justify-between">
                  <span>{chapter.title}</span>
                  <span className="text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
                    {chapter.status}
                  </span>
                </li>
              ))}
            </ul>
          </Card>
        </MotionFade>
      </section>

      <section className="rounded-3xl border border-white/10 bg-black/40 p-6 text-sm text-[var(--muted)]">
        <h2 className="text-lg font-semibold text-white">Chapter 0: The Phone Talks Back</h2>
        <p className="mt-3">
          The screen fades in. A pixel pulse. A gentle vibration. Your phone is not just a device; it
          is a guide. It knows you are overwhelmed. It offers the first rule: move one step, then
          another.
        </p>
        <p className="mt-3">
          The forest is not hostile. It is uncharted. When you take a step, it reveals a path. When
          you pause, it waits. The story is yours.
        </p>
      </section>

      <ChoiceMoment />
    </div>
  );
}
