import { defineCollection, z } from 'astro:content';

const projects = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    category: z.string(),
    year: z.string(),
    concept: z.string(),
    previewImage: z.string(),
    gallery: z.array(z.string()).optional(),
  }),
});

export const collections = { projects };