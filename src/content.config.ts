import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * A picture or a video of the strip at the top. `cover.webp` alone is enough. A name without a path is a
 * file in `public/<blog or projects>/<slug>/media/`, here and everywhere else in a post or a project.
 */
const media = z.union([
  z.string().transform((src) => ({ src, caption: undefined, poster: undefined })),
  z.strictObject({
    src: z.string(),
    caption: z.string().optional(),
    /** Videos only: the still shown until it plays. The file isn't downloaded before that. */
    poster: z.string().optional(),
  }),
]);

// Strict, so a misspelled field stops the build instead of being ignored.
const shared = {
  title: z.string(),
  tags: z.array(z.string()).default([]),
  /** Only under `pnpm dev`, never in a build. */
  draft: z.boolean().default(false),
  gallery: z.array(media).default([]),
  /** Picture for the share image, when the cover doesn't survive the crop. */
  share: z.string().optional(),
};

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.strictObject({
    ...shared,
    description: z.string().optional(),
    date: z.date(),
    /** Only for posts written with someone: `me` and the others, in order. */
    authors: z
      .array(z.union([z.literal('me'), z.strictObject({ name: z.string(), url: z.url().optional(), image: z.string().startsWith('/').optional() })]))
      .min(1)
      .default(['me']),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.strictObject({
    ...shared,
    description: z.string(),
    year: z.number(),
    /** Place among the projects of the same year, lowest first. Without one it goes at the top. */
    order: z.number().default(0),
    /** On the home page. */
    featured: z.boolean().default(false),
    github: z.url().optional(),
    url: z.url().optional(),
    /** A summary for the markdown version of the page. */
    highlights: z.array(z.string()).default([]),
  }),
});

export const collections = { blog, projects };
