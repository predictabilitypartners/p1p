import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const caseStudies = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/case-studies' }),
  schema: z.object({
    title: z.string(), // the outcome, used as the headline
    client: z.string(),
    industry: z.string(),
    summary: z.string(),
    stats: z.array(z.object({ value: z.string(), label: z.string() })),
    chart: z.string().optional(), // image path, e.g. /media/case-chart.png
    chartCaption: z.string().optional(),
    testimonial: z
      .object({ quote: z.string(), name: z.string(), role: z.string() })
      .optional(),
    order: z.number().default(0),
    draft: z.boolean().default(false),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    line: z.number().min(0).max(4).optional(), // red dot position on The Line, 0 to 4
    draft: z.boolean().default(false),
  }),
});

export const collections = { 'case-studies': caseStudies, blog };
