import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const summary = z.object({ title: z.string(), description: z.string() });
const articles = summary.extend({
  published: z.coerce.date(),
  updated: z.coerce.date().optional(),
  category: z.string(),
  tags: z.array(z.string()).default([]),
  draft: z.boolean().default(true),
});
const entries = (directory: string) => glob({
  base: './src/content/' + directory,
  pattern: '**/*.{md,mdx}',
});

export const collections = {
  projects: defineCollection({
    loader: entries('projects'),
    schema: summary.extend({
      status: z.enum(['Planned', 'In progress', 'Complete']),
      stack: z.array(z.string()).default([]),
      links: z.object({
        repository: z.string().url().optional(),
        swagger: z.string().url().optional(),
        postman: z.string().url().optional(),
        demo: z.string().url().optional(),
      }).optional(),
    }),
  }),
  blog: defineCollection({ loader: entries('blog'), schema: articles }),
  knowledge: defineCollection({ loader: entries('knowledge'), schema: articles }),
};
