import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  schema: () => z.object({
    title:       z.string(),
    date:        z.coerce.date(),
    description: z.string(),
    draft:       z.boolean().optional().default(false),
    tags:        z.array(z.string()).optional().default([]),
  }),
});

export const collections = { blog };
