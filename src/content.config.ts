import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(), // leave out for no subhead; pages fall back to the site description for meta tags
    date: z.coerce.date(),
    line: z.number().min(0).max(4).optional(), // red dot position on The Line, 0 to 4
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
