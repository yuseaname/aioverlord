import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PATHS } from '@/lib/paths';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ChoiceMoment } from '@/components/ChoiceMoment';
import { PathTracker } from '@/components/PathTracker';
import { SITE_NAME, SITE_URL } from '@/lib/constants';

type PageProps = {
  params: { slug: string };
};

export function generateStaticParams() {
  return PATHS.map((path) => ({ slug: path.slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const path = PATHS.find((item) => item.slug === params.slug);
  if (!path) return {};
  return {
    title: path.title,
    description: path.summary,
    alternates: { canonical: `${SITE_URL}/paths/${path.slug}` },
    openGraph: {
      title: `${SITE_NAME} - ${path.title}`,
      description: path.summary,
      url: `${SITE_URL}/paths/${path.slug}`,
      images: ['/og-default.svg'],
    },
  };
}

export default function PathDetailPage({ params }: PageProps) {
  const path = PATHS.find((item) => item.slug === params.slug);
  if (!path) return notFound();

  return (
    <div className="space-y-10">
      <PathTracker slug={path.slug} />
      <SectionHeading
        eyebrow="Path"
        title={path.title}
        subtitle={path.summary}
        actions={<Button variant="secondary" href="/paths">All paths</Button>}
      />
      <div className="rounded-3xl border border-white/10 bg-black/40 p-6 text-sm text-[var(--muted)]">
        <p>{path.narrative}</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card title="What you'll learn">
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-[var(--muted)]">
            {path.learn.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Card>
        <Card title="Small wins">
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-[var(--muted)]">
            {path.wins.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card title="Tools you'll eventually unlock">
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-[var(--muted)]">
            {path.tools.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Card>
        <Card title="Suggested journal entries">
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-[var(--muted)]">
            {path.suggestedPosts.map((slug) => (
              <li key={slug}>
                <Link href={`/blog/${slug}`} className="text-[var(--accent)]">
                  {slug.replace(/-/g, ' ')}
                </Link>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <ChoiceMoment title="Architect or Explorer?" />
    </div>
  );
}
