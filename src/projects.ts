import { getCollection } from 'astro:content'

// Drafts only show while you work on the site, or with SHOW_DRAFTS=1 npm run build
const showDrafts = import.meta.env.DEV || Boolean(process.env.SHOW_DRAFTS)

export async function allProjects() {
  const list = await getCollection('projects', ({ data }) => showDrafts || !data.draft)
  return list.sort((a, b) => a.data.order - b.data.order)
}
