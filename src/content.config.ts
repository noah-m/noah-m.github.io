import { defineCollection, z } from 'astro:content'
import { glob } from 'astro/loaders'

// One folder per project in src/content/projects. These are the lines at the top of each index.mdx.
const projects = defineCollection({
  loader: glob({
    pattern: '*/index.mdx',
    base: './src/content/projects',
    generateId: ({ entry }) => entry.split('/')[0],
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(), // one or two sentences, shown on the front page and at the top of the project
      where: z.string(),
      when: z.string(),
      order: z.number(), // 1 is first on the front page
      cover: image(),
      coverAlt: z.string(),
      coverFit: z.enum(['cover', 'contain']).default('cover'), // contain shows the whole picture (drawings)
      draft: z.boolean().default(false), // true hides it from the finished site
    }),
})

export const collections = { projects }
