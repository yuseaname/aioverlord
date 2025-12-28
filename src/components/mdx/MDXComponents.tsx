import Link from 'next/link';
import type { AnchorHTMLAttributes, HTMLAttributes } from 'react';

export const MDXComponents = {
  h2: (props: HTMLAttributes<HTMLHeadingElement>) => (
    <h2 className="mt-8 text-2xl font-semibold text-white" {...props} />
  ),
  h3: (props: HTMLAttributes<HTMLHeadingElement>) => (
    <h3 className="mt-6 text-xl font-semibold text-white" {...props} />
  ),
  p: (props: HTMLAttributes<HTMLParagraphElement>) => (
    <p className="mt-4 text-sm leading-7 text-[var(--muted)]" {...props} />
  ),
  ul: (props: HTMLAttributes<HTMLUListElement>) => (
    <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-[var(--muted)]" {...props} />
  ),
  ol: (props: HTMLAttributes<HTMLOListElement>) => (
    <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm text-[var(--muted)]" {...props} />
  ),
  a: (props: AnchorHTMLAttributes<HTMLAnchorElement>) => {
    const href = props.href ?? '';
    if (href.startsWith('/')) {
      return <Link href={href} className="text-[var(--accent)] underline underline-offset-4" {...props} />;
    }
    return <a className="text-[var(--accent)] underline underline-offset-4" {...props} />;
  },
};
