import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const research = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/research' }),
  schema: z.object({
    order: z.number(),
    status: z.string(),
    title: z.string(),
    question: z.string(),
    role: z.string(),
    areas: z.array(z.enum(['Learning Science', 'UX Research', 'Data Analytics'])),
    method: z.string(),
    demo: z.array(z.object({ label: z.string(), visual: z.string(), caption: z.string() })).length(2),
    source: z.url().optional(),
  }),
});

export const collections = { research };
