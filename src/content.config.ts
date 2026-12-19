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
    summary: z.string(),
  }),
});

export const collections = { research };
