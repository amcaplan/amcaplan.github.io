import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    description: z.string().default(''),
    tags: z.array(z.string()).default([]),
    featured: z.boolean().optional().default(false),
    coverImage: z.string().optional(),
    coverAlt: z.string().optional(),
    legacyPath: z.string().optional(),
  }),
});

const talks = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/talks' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    event: z.string(),
    description: z.string().default(''),
    tags: z.array(z.string()).default([]),
    speakerdeckId: z.string().nullable().optional(),
    speakerdeckUrl: z.string().nullable().optional(),
    youtubeId: z.string().nullable().optional(),
    slideImage: z.string(),
    slideNumber: z.number().int().min(1).optional().default(1),
    featured: z.boolean().optional().default(false),
    legacyPath: z.string().optional(),
  }),
});

export const collections = { posts, talks };
