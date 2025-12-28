import { SITE_URL } from '@/lib/constants';
import { getPostSlugs } from '@/lib/content';
import { PATHS } from '@/lib/paths';

export async function GET() {
  const staticRoutes = [
    '',
    '/play',
    '/paths',
    '/how-to-play',
    '/ai-overlord',
    '/tournaments',
    '/tools',
    '/progress',
    '/community',
    '/blog',
    '/about',
    '/legal/privacy',
    '/legal/terms',
    '/legal/disclosure',
  ];

  const postRoutes = getPostSlugs().map((slug) => `/blog/${slug}`);
  const pathRoutes = PATHS.map((path) => `/paths/${path.slug}`);
  const allRoutes = [...staticRoutes, ...pathRoutes, ...postRoutes];

  const body = `<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n` +
    `<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">` +
    allRoutes
      .map((route) => {
        return `<url><loc>${SITE_URL}${route}</loc></url>`;
      })
      .join('') +
    `</urlset>`;

  return new Response(body, {
    headers: {
      'Content-Type': 'application/xml',
    },
  });
}
