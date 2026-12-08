// Fetches GitHub stars for every GitHub repo linked from README.md and writes
// them to .vitepress/stars.json. The site reads that file at build time, so the
// build needs no network. Run again to refresh: npm run stars
//
// Needs a GitHub token: GITHUB_TOKEN, or the one the gh CLI is signed in with.
import { execSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'

const root = new URL('..', import.meta.url)
const readme = readFileSync(new URL('README.md', root), 'utf8')
const token = process.env.GITHUB_TOKEN || execSync('gh auth token', { encoding: 'utf8' }).trim()

const repos = [
  ...new Set(
    [...readme.matchAll(/^- \[[^\]]+\]\(https:\/\/github\.com\/([^/)\s]+)\/([^/)#?\s]+)/gm)].map(
      ([, owner, name]) => `${owner}/${name.replace(/\.git$/, '')}`,
    ),
  ),
]

const stars = {}
const missing = []
for (let i = 0; i < repos.length; i += 100) {
  const batch = repos.slice(i, i + 100)
  const fields = batch
    .map((full, k) => {
      const [owner, name] = full.split('/')
      return `r${k}: repository(owner: ${JSON.stringify(owner)}, name: ${JSON.stringify(name)}) { nameWithOwner stargazerCount }`
    })
    .join('\n')
  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: { Authorization: `bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ query: `{ ${fields} }` }),
  })
  if (!res.ok) throw new Error(`GitHub answered ${res.status}: ${await res.text()}`)
  // A repo that was deleted or renamed comes back as null with an error. Skip it.
  const { data } = await res.json()
  batch.forEach((full, k) => {
    const repo = data?.[`r${k}`]
    if (repo) stars[full.toLowerCase()] = repo.stargazerCount
    else missing.push(full)
  })
}

const sorted = Object.fromEntries(Object.entries(stars).sort(([a], [b]) => a.localeCompare(b)))
writeFileSync(
  new URL('.vitepress/stars.json', root),
  JSON.stringify({ fetched: new Date().toISOString().slice(0, 10), stars: sorted }, null, 2) + '\n',
)
console.log(`Saved stars for ${Object.keys(stars).length} of ${repos.length} repos.`)
if (missing.length) console.log(`Not found (deleted, renamed or private): ${missing.join(', ')}`)
