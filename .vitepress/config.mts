import { readFileSync } from 'node:fs'
import { defineConfig } from 'vitepress'
import { readmePlugin } from './readme-plugin'
import { formatStars, starsFetched, starsFor } from './stars'

// The site is the README. Nothing is copied: VitePress reads README.md
// and serves it as the home page, so every push to main updates the site.
const repo = 'https://github.com/varun1505/awesome-software-factories'
const hostname = 'https://awesome-software-factories.fyi'

export default defineConfig({
  title: 'Awesome Software Factories',
  description:
    'A curated list of software factories: systems that run AI coding agents autonomously, in parallel, and in loops to turn a backlog into working software.',
  lang: 'en-US',
  head: [
    ['link', { rel: 'icon', href: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🏭</text></svg>" }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:title', content: 'Awesome Software Factories' }],
    ['meta', { property: 'og:description', content: 'A curated list of systems that run AI coding agents autonomously, in parallel, and in loops.' }],
    ['meta', { property: 'og:url', content: hostname }],
    ['meta', { name: 'twitter:card', content: 'summary' }],
  ],
  cleanUrls: true,
  lastUpdated: true,
  // Section links stop just below the bars stuck at the top of the screen.
  // EntryFilter.vue sizes .scroll-probe to end where those bars end.
  scrollOffset: { selector: '.scroll-probe', padding: 24 },
  srcExclude: ['.github/**', 'LICENSE'],
  rewrites: {
    'README.md': 'index.md',
    'CONTRIBUTING.md': 'contributing.md',
  },
  sitemap: { hostname },
  markdown: {
    config: (md) => readmePlugin(md, repo),
  },
  // Put the section list on the left, like a sidebar that follows the scroll.
  // The home page also gets a hero, with the number of entries in the list.
  transformPageData(pageData) {
    pageData.frontmatter.aside ??= 'left'
    if (pageData.relativePath === 'index.md') {
      const readme = readFileSync(new URL('../README.md', import.meta.url), 'utf8')
      pageData.frontmatter.hero = true
      const entry = /^- \[[^\]]+\]\([^)]+\) [-–—] /gm
      pageData.frontmatter.entryCount = readme.match(entry)?.length ?? 0
      // Sections that hold entries, so "Contents" and "License" do not count.
      pageData.frontmatter.sectionCount = readme.split(/^## /m).filter((s) => s.match(entry)).length
      pageData.frontmatter.topFactories = topFactories(readme, 5)
      pageData.frontmatter.starsFetched = starsFetched
    }
  },
  themeConfig: {
    nav: [
      { text: 'List', link: '/' },
      { text: 'Contribute', link: '/contributing' },
    ],
    outline: { level: [2, 3], label: 'Sections' },
    search: { provider: 'local' },
    socialLinks: [{ icon: 'github', link: repo }],
    editLink: {
      pattern: `${repo}/edit/main/:path`,
      text: 'Suggest a change on GitHub',
    },
    lastUpdated: {
      text: 'Last updated',
      formatOptions: { dateStyle: 'medium', forceLocale: true },
    },
    footer: {
      message: 'Released under CC0 1.0.',
    },
  },
})

// The most-starred maintained entries in "Open-source factories", for the
// panel at the top of the home page. Stars come from .vitepress/stars.json.
function topFactories(readme: string, count: number) {
  const section = readme.split(/^## /m).find((s) => s.startsWith('Open-source factories')) ?? ''
  return [...section.matchAll(/^- \[([^\]]+)\]\(([^)]+)\) [-–—] (.*)$/gm)]
    .map(([, name, url, rest]) => ({
      name,
      url,
      stars: starsFor(url) ?? 0,
      unmaintained: rest.includes('unmaintained'),
      // Plain text: drop the tags, keep link text, drop code marks.
      description: rest
        .replace(/`(Backends:|⚠️|💰)[^`]*`/g, '')
        .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
        .replace(/`([^`]+)`/g, '$1')
        .trim(),
    }))
    .filter((f) => f.stars > 0 && !f.unmaintained)
    .sort((a, b) => b.stars - a.stars)
    .slice(0, count)
    .map(({ unmaintained, ...f }) => ({ ...f, starsLabel: formatStars(f.stars) }))
}
