import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { servicePages } from './data/services';
import { projects } from './data/projects';

const log = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/log' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    // Scott supplies the final text. Only an explicit draft: false publishes it.
    draft: z.boolean().default(true),
    projects: z
      .array(
        z.string().refine((slug) => projects.some((project) => project.slug === slug), 'Unknown project slug')
      )
      .default([]),
    // Omit to infer links from project tags. An explicit list overrides that choice.
    services: z.array(z.string().refine(
      slug => servicePages.some(service => service.slug === slug), 'Unknown service slug'
    )).optional(),
    youtubeId: z
      .string()
      .regex(/^[A-Za-z0-9_-]{11}$/)
      .optional(),
  }),
});

export const collections = { log };
