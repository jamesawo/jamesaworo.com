import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    coverImage: z.string().min(1).optional(),
    coverAlt: z.string().min(1).optional(),
    // `published: false` means the post is still a draft and must stay hidden.
    published: z.boolean().default(false)
  })
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishedAt: z.coerce.date(),
    featured: z.boolean().default(false),
    tools: z.array(z.string()).default([]),
    features: z.array(z.string()).default([]),
    demoUrl: z.url().optional(),
    demoEnabled: z.boolean().default(false),
    sourceUrl: z.url().optional(),
    screenshots: z.array(z.url()).default([])
  })
});

export const collections = { blog, projects };
