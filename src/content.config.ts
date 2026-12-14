import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    // One or two sentences. Shown on the blog list and as the LinkedIn preview text.
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    // Project = write-up of something I built. Learning = what I learned / explained. Notes = short thoughts.
    category: z.enum(['Project', 'Learning', 'Notes']).default('Learning'),
    // Optional: group posts into a numbered series, e.g. { name: "TinyML on the RP2040", part: 1 }
    series: z.object({ name: z.string(), part: z.number().int().positive() }).optional(),
    // Drafts are visible in `npm run dev` only and never published.
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
