import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    author: z.string().default('Joshua and Kate Easton'),
    publishDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.enum(['wedding-planning', 'gold-coast-venues', 'photography-tips', 'real-weddings']),
    tags: z.array(z.string()).default([]),
    featuredImage: z.string(),
    featuredImageAlt: z.string(),
    draft: z.boolean().default(false),
  }),
});

const gallery = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum(['weddings', 'portraits', 'honeymoon', 'events']),
    venue: z.string().optional(),
    location: z.string(),
    date: z.coerce.date(),
    featured: z.boolean().default(false),
    coverImage: z.string(),
    coverImageAlt: z.string(),
    images: z.array(z.object({
      src: z.string(),
      alt: z.string(),
    })).default([]),
  }),
});

export const collections = { blog, gallery };
