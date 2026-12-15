// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Where the site is served from.
// Today: https://akshayck06.github.io/ (user site repo, served from the root)
// With a custom domain (recommended), set SITE_URL=https://your-domain.dev and BASE_PATH=/
const SITE_URL = process.env.SITE_URL ?? 'https://akshayck06.github.io';
const BASE_PATH = process.env.BASE_PATH ?? '/';

export default defineConfig({
  site: SITE_URL,
  base: BASE_PATH,
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
      wrap: true,
    },
  },
});
