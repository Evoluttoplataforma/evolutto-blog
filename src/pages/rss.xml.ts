import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { allPosts } from '../lib/blog';

export async function GET(context: APIContext) {
  const posts = await allPosts();
  return rss({
    title: 'Blog Evolutto',
    description: 'Tendências e insights sobre consultoria digital, escala e produtização.',
    site: context.site ?? 'https://blog.evolutto.com',
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.pubDate,
      categories: [p.data.category],
      link: `/${p.slug}/`,
    })),
  });
}
