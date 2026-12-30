import { readdir, readFile, writeFile } from 'node:fs/promises'
import { defineConfig } from 'astro/config'
import mdx from '@astrojs/mdx'
import sitemap from '@astrojs/sitemap'
import remarkMath from 'remark-math'
import rehypeKatex from 'rehype-katex'

// Where the site lives. GitHub fills this in: empty for noah-m.github.io, '/portfolio' for the copy in progress.
const base = process.env.BASE_PATH || '/'
const inProgress = base !== '/'

// Links are written as if the site is at the root ("/about/"). In the copy, this puts '/portfolio' in front of them.
const prefixLinks = {
  name: 'prefix-links',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      if (!inProgress) return
      const files = await readdir(dir, { recursive: true })
      for (const file of files.filter((f) => f.endsWith('.html'))) {
        const url = new URL(file, dir)
        const html = await readFile(url, 'utf8')
        await writeFile(url, html.replace(/(href|src|poster)="(\/[^"]*)"/g, (all, name, link) =>
          link.startsWith(base + '/') || link.startsWith('//') ? all : `${name}="${base}${link}"`))
      }
    },
  },
}

// Old addresses that are printed on resumes and applications already sent. Keep these working.
const moved = {
  'triumf-air-dryer': 'copper-dryer',
  'wall-painting-robot': 'wall-painting-robot',
  'heated-umbrella': 'heated-umbrella',
  'motor-driver-hat': 'can-motor-board',
  'autonomous-robot-systems': 'turtlebot-navigation',
}
const redirects = { '/posts': '/', '/blog': '/' }
for (const [from, to] of Object.entries(moved)) {
  redirects[`/posts/${from}`] = `/projects/${to}`
  redirects[`/blog/${from}`] = `/projects/${to}`
}

// Keeps a number and its unit on the same line ("200 V")
const keepUnits = () => (tree) => {
  const walk = (node) => {
    if (node.type === 'text') node.value = node.value.replace(/(\d) (V|A|W|g|kg|mm|cm|ms|mF|µF|kΩ|Ω|°C|LSB)(?![\w])/g, '$1\u00a0$2')
    node.children?.forEach(walk)
  }
  walk(tree)
}

export default defineConfig({
  // Math is LaTeX between double dollar signs. A single one stays a normal dollar sign, for prices.
  markdown: {
    remarkPlugins: [[remarkMath, { singleDollarTextMath: false }], keepUnits],
    rehypePlugins: [rehypeKatex],
  },
  site: 'https://noah-m.github.io',
  base,
  integrations: inProgress ? [mdx(), prefixLinks] : [mdx(), sitemap()],
  redirects: inProgress ? {} : redirects,
})
