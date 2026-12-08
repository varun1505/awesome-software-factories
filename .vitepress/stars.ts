import { readFileSync } from 'node:fs'

// GitHub stars, saved by scripts/fetch-stars.mjs. Refresh with: npm run stars
const file = JSON.parse(readFileSync(new URL('./stars.json', import.meta.url), 'utf8')) as {
  fetched: string
  stars: Record<string, number>
}

export const starsFetched = file.fetched

/** Stars for a GitHub repo URL, or undefined when the URL is not a known repo. */
export function starsFor(url: string): number | undefined {
  const m = url.match(/^https:\/\/github\.com\/([^/?#]+)\/([^/?#]+)/)
  return m ? file.stars[`${m[1]}/${m[2].replace(/\.git$/, '')}`.toLowerCase()] : undefined
}

/** 142886 becomes "142.9K", 6515 becomes "6.5K". */
export function formatStars(n: number): string {
  return new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 }).format(n)
}
