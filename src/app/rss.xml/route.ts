import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '@/lib/constants';
import { getAllPosts } from '@/lib/content';

export async function GET() {
  const posts = getAllPosts();
  const items = posts
    .map((post) => {
      return `
        <item>
          <title><![CDATA[${post.frontmatter.title}]]></title>
          <description><![CDATA[${post.frontmatter.description}]]></description>
          <link>${SITE_URL}/blog/${post.slug}</link>
          <guid>${SITE_URL}/blog/${post.slug}</guid>
          <pubDate>${new Date(post.frontmatter.date).toUTCString()}</pubDate>
        </item>
      `;
    })
    .join('');

  const body = `<?xml version="1.0" encoding="UTF-8" ?>
    <rss version="2.0">
      <channel>
        <title>${SITE_NAME}</title>
        <link>${SITE_URL}</link>
        <description>${SITE_DESCRIPTION}</description>
        ${items}
      </channel>
    </rss>`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml' },
  });
}
