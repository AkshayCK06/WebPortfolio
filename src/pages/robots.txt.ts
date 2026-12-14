import type { APIContext } from 'astro';
import { url } from '../lib/url';

export function GET({ site }: APIContext) {
  const sitemap = new URL(url('sitemap-index.xml'), site).href;
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${sitemap}\n`);
}
