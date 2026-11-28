import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import mdx from '@mdx-js/rollup'
import remarkFrontmatter from 'remark-frontmatter'
import remarkGfm from 'remark-gfm'
import remarkMdxFrontmatter from 'remark-mdx-frontmatter'

/**
 * Adds `readingTime` (minutes, ~230 words/min) to each MDX file's frontmatter,
 * so articles never need it maintained by hand. Runs before frontmatter is exported.
 */
function remarkReadingTime() {
  return (tree) => {
    let words = 0
    const walk = (node) => {
      if (node.type === 'text' && typeof node.value === 'string') {
        words += node.value.split(/\s+/).filter(Boolean).length
      }
      node.children?.forEach(walk)
    }
    walk(tree)
    const minutes = Math.max(1, Math.round(words / 230))
    const yaml = tree.children.find((node) => node.type === 'yaml')
    const line = `readingTime: ${minutes}\nwordCount: ${words}`
    if (yaml) yaml.value = `${yaml.value}\n${line}`
    else tree.children.unshift({ type: 'yaml', value: line })
  }
}

const SITE_URL = 'https://www.247meetings.com'
const NOINDEX = new Set(['/404', '/thank-you'])

/** Writes sitemap.xml from the pre-rendered pages (WEBSITE_SPEC.md §12). */
function writeSitemap(outDir) {
  const urls = []
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name)
      if (entry.isDirectory()) walk(full)
      else if (entry.name.endsWith('.html')) {
        let route = '/' + path.relative(outDir, full).replace(/\\/g, '/').replace(/(index)?\.html$/, '').replace(/\/$/, '')
        if (route === '/index') route = '/'
        if (!NOINDEX.has(route)) urls.push(route || '/')
      }
    }
  }
  walk(outDir)
  urls.sort()
  const body = urls.map((u) => `  <url><loc>${SITE_URL}${u === '/' ? '/' : u}</loc></url>`).join('\n')
  fs.writeFileSync(path.join(outDir, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`)
  console.log(`[sitemap] ${urls.length} URLs written`)
}

export default defineConfig({
  ssgOptions: {
    script: 'async',
    formatting: 'none',
    dirStyle: 'flat',
    onFinished: (dir) => writeSitemap(dir ?? path.resolve('dist')),
  },
  plugins: [
    {
      enforce: 'pre',
      ...mdx({ remarkPlugins: [remarkGfm, remarkFrontmatter, remarkReadingTime, remarkMdxFrontmatter] }),
    },
    react({ include: /\.(jsx|js|mdx)$/ }),
    tailwindcss(),
  ],
  // host: true exposes the dev server on your Wi-Fi so phones/tablets can open it.
  // Port 5247 avoids clashing with other projects on Vite's default 5173.
  server: { host: true, port: 5247 },
  preview: { host: true, port: 4247 },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
