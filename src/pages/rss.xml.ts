import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPosts } from '../lib/posts';
import { profile } from '../data/site';
import { url } from '../lib/url';

export async function GET(context: APIContext) {
  const posts = (await getPosts()).filter((p) => !p.data.draft);
  return rss({
    title: `${profile.name} · Writing`,
    description: 'Notes on backend engineering, data, machine learning and embedded AI.',
    site: new URL(url(), context.site).href,
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.pubDate,
      categories: p.data.tags,
      link: url(`blog/${p.id}/`),
    })),
  });
}
