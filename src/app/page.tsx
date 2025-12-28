import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Badge } from '@/components/ui/Badge';
import { MotionFade } from '@/components/MotionFade';
import { JsonLd } from '@/components/JsonLd';
import { organizationJsonLd, websiteJsonLd } from '@/lib/seo';
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Home',
  description: SITE_DESCRIPTION,
  alternates: { canonical: SITE_URL },
  openGraph: {
    title: `${SITE_NAME} - Story Mode Beta`,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    images: ['/og-default.svg'],
  },
};

export default function HomePage() {
  return (
    <div className="space-y-20">
      <JsonLd data={organizationJsonLd()} />
      <JsonLd data={websiteJsonLd()} />

      <section className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <MotionFade>
          <Badge tone="accent">Story Mode Beta</Badge>
          <h1 className="mt-4 text-4xl font-semibold text-white md:text-5xl">
            Step Into the Digital Forest and build the life you actually want.
          </h1>
          <p className="mt-4 text-base text-[var(--muted)]">
            You are the Wanderer. Your phone is the guide. This is a game-like story where AI confusion
            turns into clarity, systems thinking, and small wins that compound.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button href="/play">Step Into the Digital Forest</Button>
            <Button variant="secondary" href="/paths">
              I&apos;m Just Looking Around
            </Button>
          </div>
          <div className="mt-6 flex flex-wrap gap-2 text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
            <span>Story-driven learning</span>
            <span>*</span>
            <span>No paywalls</span>
            <span>*</span>
            <span>Guest mode by default</span>
          </div>
        </MotionFade>
        <MotionFade delay={0.1}>
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-black/40 p-6">
            <Image
              src="/images/hero-forest.svg"
              alt="Cinematic forest illustration"
              width={800}
              height={600}
              className="h-auto w-full rounded-2xl"
              priority
            />
            <div className="mt-4 rounded-2xl border border-white/10 bg-black/50 p-4 text-sm text-[var(--muted)]">
              The forest adapts to you. Choose a path, earn badges, and unlock the Overlord gate when
              you&apos;re ready.
            </div>
          </div>
        </MotionFade>
      </section>

      <section className="space-y-8">
        <SectionHeading
          eyebrow="How the Forest Works"
          title="Small wins, cinematic momentum."
          subtitle="We guide you through chapters, tools, and paths with zero gatekeeping."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              title: 'Choose a Path',
              copy: 'Pick a skill tree. Every choice nudges your future recommendations.',
            },
            {
              title: 'Unlock Chapters',
              copy: 'Progress through Story Mode. Every chapter is a micro-lesson.',
            },
            {
              title: 'Earn Badges',
              copy: 'Collect cosmetic badges that track your momentum, not your perfection.',
            },
          ].map((item) => (
            <Card key={item.title} title={item.title}>
              {item.copy}
            </Card>
          ))}
        </div>
      </section>

      <section className="space-y-8">
        <SectionHeading
          eyebrow="Choose Your First Path"
          title="Five ways to escape the 9-5."
          subtitle="Every path is a tiny career map. Pick one now and you can still change later."
          actions={<Button variant="ghost" href="/paths">View all paths</Button>}
        />
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { title: 'Web Builder', slug: 'web-builder' },
            { title: 'SEO Explorer', slug: 'seo-explorer' },
            { title: 'Automation Tinkerer', slug: 'automation-tinkerer' },
          ].map((path) => (
            <Link
              key={path.slug}
              href={`/paths/${path.slug}`}
              className="rounded-2xl border border-white/10 bg-black/40 p-5 transition hover:-translate-y-1 hover:border-white/30"
            >
              <h3 className="text-lg font-semibold text-white">{path.title}</h3>
              <p className="mt-2 text-sm text-[var(--muted)]">
                A focused roadmap built for fast momentum.
              </p>
              <span className="mt-4 inline-flex text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
                Choose path
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="space-y-8">
        <SectionHeading
          eyebrow="Story Mode"
          title="The Clearing"
          subtitle="The phone speaks. The forest answers. You're not behind anymore."
        />
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-3xl border border-white/10 bg-black/40 p-6 text-sm text-[var(--muted)]">
            <p>
              Story Mode is a guided narrative where every chapter ties to a practical skill. No
              penalties. No grind. Just purposeful progress.
            </p>
            <p className="mt-4">
              You choose between Architect (light) and Explorer (recluse) nudges - both lead to the
              Overlord gate.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button variant="secondary" href="/play">
                Start Chapter 0
              </Button>
              <Button variant="ghost" href="/how-to-play">
                How it works
              </Button>
            </div>
          </div>
          <div className="rounded-3xl border border-white/10 bg-black/40 p-6">
            <h3 className="text-lg font-semibold text-white">Latest from the Journal</h3>
            <ul className="mt-4 space-y-4 text-sm text-[var(--muted)]">
              <li>
                <Link href="/blog/forest-of-clarity" className="text-white hover:text-[var(--accent)]">
                  The Forest of Clarity: Why most AI plans stall
                </Link>
              </li>
              <li>
                <Link href="/blog/cta-as-quest" className="text-white hover:text-[var(--accent)]">
                  CTA as Quest: turning buttons into story beats
                </Link>
              </li>
              <li>
                <Link href="/blog/search-as-map" className="text-white hover:text-[var(--accent)]">
                  Search as a Map: SEO that feels like exploration
                </Link>
              </li>
            </ul>
            <Button className="mt-5" variant="ghost" href="/blog">
              Read the full journal
            </Button>
          </div>
        </div>
      </section>
      {/* Ad slot placeholder: footer leaderboards would go here in the future. */}
    </div>
  );
}
