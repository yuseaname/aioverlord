import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { PATHS } from '@/lib/paths';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { SITE_NAME, SITE_URL } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Paths',
  description: 'Choose a path and explore a focused roadmap.',
  alternates: { canonical: `${SITE_URL}/paths` },
  openGraph: {
    title: `${SITE_NAME} - Paths`,
    description: 'Choose a path and explore a focused roadmap.',
    url: `${SITE_URL}/paths`,
    images: ['/og-default.svg'],
  },
};

export default function PathsPage() {
  return (
    <div className="space-y-10">
      <SectionHeading
        eyebrow="Paths"
        title="Pick a direction. You can switch later."
        subtitle="Nothing is binding in beta. Try a path, earn a badge, pivot when curiosity shifts."
        actions={<Button variant="secondary" href="/play">Return to Story Mode</Button>}
      />

      <div className="rounded-3xl border border-white/10 bg-black/40 p-6">
        <div className="grid gap-8 lg:grid-cols-[0.6fr_1.4fr] lg:items-center">
          <Image
            src="/images/path-map.svg"
            alt="Path map illustration"
            width={640}
            height={480}
            className="h-auto w-full rounded-2xl"
          />
          <div className="text-sm text-[var(--muted)]">
            <p>
              Each path is a micro-quest with small wins. Pick one, explore the tools, and move on if
              the forest whispers another direction.
            </p>
            <p className="mt-3">
              Architect nudges will keep you structured. Explorer nudges will keep you scrappy.
              Neither is wrong.
            </p>
          </div>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {PATHS.map((path) => (
          <Link
            key={path.slug}
            href={`/paths/${path.slug}`}
            className="rounded-2xl border border-white/10 bg-black/40 p-6 transition hover:-translate-y-1 hover:border-white/30"
          >
            <h3 className="text-xl font-semibold text-white">{path.title}</h3>
            <p className="mt-2 text-sm text-[var(--muted)]">{path.summary}</p>
            <span className="mt-4 inline-flex text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
              Enter path
            </span>
          </Link>
        ))}
      </div>
      {/* Ad slot placeholder: path sidebar banners will go here in the future. */}
    </div>
  );
}
