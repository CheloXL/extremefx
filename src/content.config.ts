import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    Title: z.string(),
    Published: z.coerce.date(),
    Tags: z.array(z.string()).default([]),
    Lead: z.string().optional(),
    Image: z.string().optional(),
  }),
});

export const collections = { posts };
