import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { getAllPosts } from '@/lib/content';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Badge } from '@/components/ui/Badge';
import { SITE_NAME, SITE_URL } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Journal',
  description: 'Story-driven essays on AI, systems, and digital freedom.',
  alternates: { canonical: `${SITE_URL}/blog` },
  openGraph: {
    title: `${SITE_NAME} - Journal`,
    description: 'Story-driven essays on AI, systems, and digital freedom.',
    url: `${SITE_URL}/blog`,
    images: ['/og-default.svg'],
  },
};

export default function BlogIndexPage() {
  const posts = getAllPosts();

  return (
    <div className="space-y-10">
      <SectionHeading
        eyebrow="Journal"
        title="Latest from the clearing"
        subtitle="Every entry ends with a choice moment."
      />
      <div className="grid gap-6 md:grid-cols-2">
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="rounded-3xl border border-white/10 bg-black/40 p-6 transition hover:-translate-y-1 hover:border-white/30"
          >
            <Image
              src={post.frontmatter.coverImage || '/images/blog-cover.svg'}
              alt={post.frontmatter.title}
              width={960}
              height={540}
              className="h-40 w-full rounded-2xl object-cover"
            />
            <div className="mt-4 flex flex-wrap gap-2 text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
              <Badge tone="accent">{post.frontmatter.category}</Badge>
              {post.frontmatter.tags.slice(0, 2).map((tag) => (
                <Badge key={tag} tone="amber">
                  {tag}
                </Badge>
              ))}
            </div>
            <h3 className="mt-3 text-xl font-semibold text-white">{post.frontmatter.title}</h3>
            <p className="mt-2 text-sm text-[var(--muted)]">{post.frontmatter.description}</p>
            <span className="mt-4 inline-flex text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
              Read entry
            </span>
          </Link>
        ))}
      </div>
      {/* Ad slot placeholder: journal sidebar ads will be inserted later. */}
    </div>
  );
}
