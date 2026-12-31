import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const contentFiles = (base: string) => glob({
  pattern: '**/*.{md,mdx}',
  base,
  generateId: ({ entry }) => entry.replace(/\.(md|mdx)$/, '')
});

const publications = defineCollection({
  loader: contentFiles('./src/content/publications'),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    venue: z.string(),
    authors: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),
    image: z.string(),
    paperUrl: z.url().optional(),
    paperSite: z.string().optional(),
    draft: z.boolean().default(false)
  })
});

const collectionItems = defineCollection({
  loader: contentFiles('./src/content/collections'),
  schema: z.object({
    title: z.string(),
    titleZh: z.string(),
    description: z.string(),
    descriptionZh: z.string(),
    pubDate: z.coerce.date(),
    platform: z.string(),
    platformZh: z.string(),
    tags: z.array(z.string()).default([]),
    image: z.string(),
    draft: z.boolean().default(false)
  })
});

const news = defineCollection({
  loader: contentFiles('./src/content/news'),
  schema: z.object({
    title: z.string(),
    titleZh: z.string().optional(),
    description: z.string(),
    descriptionZh: z.string().optional(),
    pubDate: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    image: z.string(),
    coverLabel: z.object({ zh: z.string(), en: z.string() }).optional(),
    linkUrl: z.url().optional(),
    draft: z.boolean().default(false)
  })
});

export const collections = { publications, collections: collectionItems, news };
