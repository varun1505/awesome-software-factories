import type MarkdownIt from 'markdown-it'
import { formatStars, starsFor } from './stars'

// Reshapes the README for the website without changing the README itself.
// 1. Points the LICENSE link at GitHub, because LICENSE is not a page.
// 2. Drops the "Contents" section, because the sidebar already lists the sections.
// 3. Marks every "- [Name](url) - description" list so the theme can draw cards.
// 4. Reads each entry's tags (`Backends: ...`, `unmaintained`, paid) into data
//    attributes, so the filter bar can show and hide entries, and draws the
//    tags as pills and badges.
// 5. Drops the title and tagline, because the hero at the top of the page shows them.
// 6. Adds the number of entries to each section heading.
// 7. Adds GitHub stars to entries that link to a GitHub repo.

// Agent families for the filter. A backend tag joins a family when the pattern matches.
const AGENTS: [string, RegExp][] = [
  ['Claude', /claude/i],
  ['Codex', /codex|openai|\bgpt\b/i],
  ['OpenCode', /opencode/i],
  ['Cursor', /cursor/i],
  ['Copilot', /copilot/i],
  ['Gemini', /gemini/i],
  ['Pi', /\bpi\b/i],
  ['Antigravity', /antigravity/i],
  ['Grok', /grok/i],
  ['Droid', /droid/i],
  ['Kiro', /kiro/i],
  ['Kimi', /kimi/i],
  ['Amp', /\bamp\b/i],
  ['Aider', /aider/i],
  ['Qwen', /qwen/i],
]
export function readmePlugin(md: MarkdownIt, repo: string) {
  md.core.ruler.push('readme-for-web', (state) => {
    const tokens = state.tokens

    // 1. LICENSE link
    for (const block of tokens) {
      for (const token of block.children ?? []) {
        if (token.type !== 'link_open') continue
        const href = token.attrGet('href') ?? ''
        if (/^(\.\/)?LICENSE$/.test(href)) token.attrSet('href', `${repo}/blob/main/LICENSE`)
      }
    }

    // 2. Contents section: the heading plus the list right after it
    const start = tokens.findIndex(
      (t, i) => t.type === 'heading_open' && tokens[i + 1]?.content.trim() === 'Contents',
    )
    if (start !== -1 && tokens[start + 3]?.type === 'bullet_list_open') {
      const level = tokens[start + 3].level
      const end = tokens.findIndex(
        (t, i) => i > start + 3 && t.type === 'bullet_list_close' && t.level === level,
      )
      if (end !== -1) tokens.splice(start, end - start + 1)
    }

    // 5. Title (with its badge) and the tagline quote right after it
    const isReadme = /(^|\/)(README|index)\.md$/.test(state.env?.relativePath ?? '')
    const h1 = isReadme ? tokens.findIndex((t) => t.type === 'heading_open' && t.tag === 'h1') : -1
    if (h1 !== -1) {
      let end = h1 + 3
      if (tokens[end]?.type === 'blockquote_open') {
        end = tokens.findIndex((t, i) => i > end && t.type === 'blockquote_close' && t.level === tokens[h1 + 3].level) + 1
      }
      tokens.splice(h1, end - h1)
    }

    // 3. Entry lists
    for (let i = 0; i < tokens.length; i++) {
      const list = tokens[i]
      if (list.type !== 'bullet_list_open') continue
      const items: { item: (typeof tokens)[number]; inline: (typeof tokens)[number] }[] = []
      let allEntries = true
      for (let j = i + 1; j < tokens.length; j++) {
        const t = tokens[j]
        if (t.type === 'bullet_list_close' && t.level === list.level) break
        if (t.type !== 'list_item_open' || t.level !== list.level + 1) continue
        const inline = tokens.slice(j + 1).find((x) => x.type === 'inline')
        if (inline?.children?.[0]?.type === 'link_open') items.push({ item: t, inline })
        else allEntries = false
      }
      if (!allEntries || items.length === 0) continue
      list.attrJoin('class', 'entries')
      for (const { item, inline } of items) {
        item.attrJoin('class', 'entry')
        const children = inline.children!
        const close = children.findIndex((c) => c.type === 'link_close')
        const next = children[close + 1]
        // Drop the " - " that separates the name from the description.
        if (next?.type === 'text') next.content = next.content.replace(/^\s*[-–—]\s*/, '')

        // 4. Tags. Only codes after the description count as tags, so code
        // inside the description (like `npm create factory`) stays as it is.
        const tags = children.filter(
          (c, k) => k > close && c.type === 'code_inline' && isTag(c.content),
        )
        for (const code of tags) {
          if (code.content.startsWith('Backends:')) {
            const names = code.content.slice('Backends:'.length).split(',').map((x) => x.trim()).filter(Boolean)
            const agents = AGENTS.filter(([, re]) => re.test(code.content)).map(([name]) => name)
            if (agents.length) item.attrSet('data-agents', agents.join('|'))
            code.type = 'html_inline'
            code.content = `<span class="tags">${names.map((n) => `<span class="tag">${esc(n)}</span>`).join('')}</span>`
          } else if (code.content.includes('unmaintained')) {
            item.attrSet('data-unmaintained', '')
            code.type = 'html_inline'
            code.content = '<span class="badge badge-warn">Unmaintained</span>'
          } else {
            item.attrSet('data-paid', '')
            code.type = 'html_inline'
            code.content = '<span class="badge badge-paid">Paid</span>'
          }
        }
        // 7. Stars
        const stars = starsFor(children[0].attrGet('href') ?? '')
        let starsHtml = ''
        if (stars !== undefined) {
          item.attrSet('data-stars', String(stars))
          const label = `${stars.toLocaleString('en-US')} GitHub stars`
          starsHtml = `<span class="stars" role="img" aria-label="${label}" title="${label}"><span class="star-icon"></span>${formatStars(stars)}</span>`
        }

        // Wrap the description, so the card can stack name, text and tags.
        const firstTag = tags.length ? children.indexOf(tags[0]) : children.length
        const open = new state.Token('html_inline', '', 0)
        open.content = '<span class="desc">'
        const shut = new state.Token('html_inline', '', 0)
        shut.content = `</span><span class="meta">${starsHtml}`
        const end = new state.Token('html_inline', '', 0)
        end.content = '</span>'
        children.splice(firstTag, 0, shut)
        children.splice(close + 1, 0, open)
        children.push(end)
      }
    }

    // The legend names the tags, so it shows them as the same badges.
    for (const block of tokens) {
      for (const code of block.children ?? []) {
        if (code.type !== 'code_inline') continue
        if (code.content.includes('unmaintained')) {
          code.type = 'html_inline'
          code.content = '<span class="badge badge-warn">Unmaintained</span>'
        } else if (code.content.trim() === '💰') {
          code.type = 'html_inline'
          code.content = '<span class="badge badge-paid">Paid</span>'
        }
      }
    }

    // 6. Entry counts on headings. The count is not part of the heading's name:
    // VitePress leaves .ignore-header out of the sidebar and the anchor.
    for (let i = 0; i < tokens.length; i++) {
      const t = tokens[i]
      if (t.type !== 'heading_open' || (t.tag !== 'h2' && t.tag !== 'h3')) continue
      let count = 0
      for (let j = i + 3; j < tokens.length; j++) {
        const x = tokens[j]
        if (x.type === 'heading_open' && (x.tag === 'h2' || x.tag === t.tag || x.tag === 'h1')) break
        if (x.type === 'list_item_open' && (x.attrGet('class') ?? '').includes('entry')) count++
      }
      if (!count) continue
      const badge = new state.Token('html_inline', '', 0)
      badge.content = ` <span class="h-count ignore-header">${count}</span>`
      tokens[i + 1].children?.push(badge)
    }
  })
}

function isTag(text: string) {
  return text.startsWith('Backends:') || text.includes('unmaintained') || text.includes('💰')
}

function esc(text: string) {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}
