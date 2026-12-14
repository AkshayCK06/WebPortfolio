# Akshay Kashyap · Portfolio & Blog

Personal site with a portfolio and a blog, built with [Astro](https://astro.build). It deploys to GitHub Pages automatically on every push to `main`.

## Run locally

```bash
npm install
npm run dev        # http://localhost:4321/WebPortfolio/
npm run build      # production build into dist/
```

## Edit the portfolio

All home-page content (experience, projects, skills, education, the "Now" panel, links) is in **`src/data/site.ts`**. Update the `now` list every month or two. Edit that file; you don't need to touch HTML.

## Write and publish a blog post

1. `npm run new-post -- "My post title"` creates `src/content/blog/my-post-title.md` as a draft.
2. Fill in the frontmatter:
   - `category`: `Project` (a write-up of something you built), `Learning` (something you learned or explain), or `Notes` (short thoughts).
   - `series` (optional): `name` and `part`, to group posts into a numbered series. Posts in a series link to each other automatically.
3. Write in Markdown. `## Headings` appear in the post's table of contents. `npm run dev` shows drafts locally.
4. When it's ready, set `draft: false`, then commit and push to `main`.
5. About a minute later it is live at `/blog/my-post-title/`, with its own LinkedIn preview image, and it appears in the RSS feed.

You can also write a post entirely on GitHub.com: open `src/content/blog/`, choose **Add file → Create new file**, paste the frontmatter from an existing post, and commit.

### Sharing on LinkedIn
Paste the post URL into your LinkedIn post. LinkedIn reads the title, description and the generated image (`/og/<slug>.png`). To refresh a preview LinkedIn has cached, use the [Post Inspector](https://www.linkedin.com/post-inspector/).

## Deployment (one-time setup)

GitHub repo → **Settings → Pages → Build and deployment → Source: GitHub Actions**. The workflow is in `.github/workflows/deploy.yml`.

### Custom domain (recommended)
Buy a domain, add it under Settings → Pages, then in `deploy.yml` set `SITE_URL=https://your-domain` and `BASE_PATH=/`.

## Analytics
Set `goatcounterCode` in `src/data/site.ts` after creating a free account at goatcounter.com. It is cookie-free, so you don't need a cookie banner.

## Structure
```
src/data/site.ts           all portfolio content
src/content/blog/*.md      blog posts
src/pages/                 home, blog list, post pages, RSS, OG images
src/styles/global.css      design tokens and styles
legacy/                    the previous single-page site, for reference
```
