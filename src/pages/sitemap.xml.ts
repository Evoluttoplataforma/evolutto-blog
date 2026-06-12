import type { APIContext } from 'astro';
import { allPosts, categoriesOf } from '../lib/blog';

export async function GET(context: APIContext) {
  const base = (context.site ?? new URL('https://blog.evolutto.com')).toString().replace(/\/$/, '');
  const posts = await allPosts();
  const cats = categoriesOf(posts);
  const totalPages = Math.ceil(posts.length / 12);

  const urls: { loc: string; lastmod?: string }[] = [
    { loc: `${base}/` },
    { loc: `${base}/artigos/` },
    { loc: `${base}/buscar/` },
    ...Array.from({ length: Math.max(0, totalPages - 1) }, (_, i) => ({ loc: `${base}/artigos/${i + 2}/` })),
    ...cats.map((c) => ({ loc: `${base}/categoria/${c.slug}/` })),
    ...posts.map((p) => ({
      loc: `${base}/${p.slug}/`,
      lastmod: (p.data.updatedDate ?? p.data.pubDate).toISOString().slice(0, 10),
    })),
  ];

  const body =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls
      .map((u) => `  <url><loc>${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`)
      .join('\n') +
    `\n</urlset>\n`;

  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
}
