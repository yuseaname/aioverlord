import { compileMDX } from 'next-mdx-remote/rsc';
import { MDXComponents } from '@/components/mdx/MDXComponents';

export async function renderMdx(source: string) {
  const { content } = await compileMDX({
    source,
    components: MDXComponents,
    options: { parseFrontmatter: false },
  });
  return content;
}
