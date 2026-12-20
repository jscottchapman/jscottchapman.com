import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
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
    youtubeId: z
      .string()
      .regex(/^[A-Za-z0-9_-]{11}$/)
      .optional(),
  }),
});

export const collections = { log };
