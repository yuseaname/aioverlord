import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getPostBySlug, getPostSlugs } from '@/lib/content';
import { renderMdx } from '@/lib/mdx';
import { ChoiceMoment } from '@/components/ChoiceMoment';
import { JsonLd } from '@/components/JsonLd';
import { blogPostingJsonLd } from '@/lib/seo';
import { SITE_NAME, SITE_URL } from '@/lib/constants';
import { PostTracker } from '@/components/PostTracker';

type PageProps = {
  params: { slug: string };
};

export function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  if (!params?.slug) return {};
  const post = getPostBySlug(params.slug);
  if (!post) return {};
  return {
    title: post.frontmatter.title,
    description: post.frontmatter.description,
    alternates: { canonical: `${SITE_URL}/blog/${post.slug}` },
    openGraph: {
      title: `${SITE_NAME} - ${post.frontmatter.title}`,
      description: post.frontmatter.description,
      url: `${SITE_URL}/blog/${post.slug}`,
      images: [post.frontmatter.coverImage || '/og-default.svg'],
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  if (!params?.slug) return notFound();
  const post = getPostBySlug(params.slug);
  if (!post) return notFound();
  const content = await renderMdx(post.content);

  return (
    <div className="space-y-10">
      <PostTracker slug={post.slug} />
      <JsonLd
        data={blogPostingJsonLd({
          title: post.frontmatter.title,
          description: post.frontmatter.description,
          slug: post.slug,
          datePublished: post.frontmatter.date,
        })}
      />
      <header className="space-y-4">
        <p className="text-xs uppercase tracking-[0.3em] text-[var(--muted)]">
          {post.frontmatter.category}
        </p>
        <h1 className="text-3xl font-semibold text-white md:text-4xl">
          {post.frontmatter.title}
        </h1>
        <p className="text-sm text-[var(--muted)]">{post.frontmatter.description}</p>
        <Image
          src={post.frontmatter.coverImage || '/images/blog-cover.svg'}
          alt={post.frontmatter.title}
          width={960}
          height={540}
          className="h-64 w-full rounded-3xl object-cover"
        />
      </header>
      <article className="max-w-none">{content}</article>
      <ChoiceMoment />
      {/* Ad slot placeholder: in-article ads would be placed after choice moments in the future. */}
    </div>
  );
}
