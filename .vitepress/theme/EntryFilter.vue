<script setup lang="ts">
// Filter bar for the list. It reads the data attributes that readme-plugin.ts
// puts on each entry, then hides the entries and sections that do not match.
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vitepress'

const route = useRoute()
const agents = ref<{ name: string; count: number }[]>([])
const agent = ref('')
const query = ref('')
const hideUnmaintained = ref(false)
const freeOnly = ref(false)
const total = ref(0)
const showAllAgents = ref(false)

// Show the most used agents first. The rest wait behind a "more" button, so
// the sticky bar stays one row of chips. The chosen agent always stays visible.
const TOP_AGENTS = 5
const visibleAgents = computed(() => {
  if (showAllAgents.value) return agents.value
  const top = agents.value.slice(0, TOP_AGENTS)
  const chosen = agents.value.find((a) => a.name === agent.value)
  return chosen && !top.includes(chosen) ? [...top, chosen] : top
})
const hiddenCount = computed(() => agents.value.length - visibleAgents.value.length)
const shown = ref(0)

let entries: HTMLElement[] = []

// The bars that stay on screen change with the width: the top bar is fixed
// from 960px, and VitePress adds a sticky "Sections" bar below 1280px. Measure
// them, stick the filter bar just under them, and size an invisible marker to
// end where the stuck filter bar ends. config.mts points scrollOffset at that
// marker, so section links stop just below whatever is stuck at the top.
const bar = ref<HTMLElement | null>(null)
const filterTop = ref<number | null>(null)
const probeHeight = ref(0)
let resizeObserver: ResizeObserver | undefined

function stuckBottom(el: Element | null) {
  if (!(el instanceof HTMLElement)) return 0
  const cs = getComputedStyle(el)
  if (cs.display === 'none') return 0
  if (cs.position === 'fixed') return el.getBoundingClientRect().top + el.offsetHeight
  if (cs.position === 'sticky') return (parseFloat(cs.top) || 0) + el.offsetHeight
  return 0
}

function measure() {
  const top = Math.max(stuckBottom(document.querySelector('.VPNav')), stuckBottom(document.querySelector('.VPLocalNav')))
  filterTop.value = top
  probeHeight.value = top + (bar.value?.offsetHeight ?? 0)
}

function scan() {
  entries = [...document.querySelectorAll<HTMLElement>('.vp-doc li.entry')]
  total.value = entries.length
  const counts = new Map<string, number>()
  for (const el of entries) {
    for (const name of (el.dataset.agents ?? '').split('|').filter(Boolean)) {
      counts.set(name, (counts.get(name) ?? 0) + 1)
    }
  }
  agents.value = [...counts]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
}

function apply() {
  const q = query.value.trim().toLowerCase()
  let visible = 0
  for (const el of entries) {
    const ok =
      (!agent.value || (el.dataset.agents ?? '').split('|').includes(agent.value)) &&
      (!q || (el.textContent ?? '').toLowerCase().includes(q)) &&
      (!hideUnmaintained.value || !('unmaintained' in el.dataset)) &&
      (!freeOnly.value || !('paid' in el.dataset))
    el.classList.toggle('filter-hidden', !ok)
    if (ok) visible++
  }
  shown.value = visible
  hideEmptySections()
  syncUrl()
}

// Hide a heading and its text when every entry under it is hidden.
function hideEmptySections() {
  const root = document.querySelector('.vp-doc > div')
  if (!root) return
  const blocks = [...root.children] as HTMLElement[]
  blocks.forEach((el) => el.classList.remove('filter-hidden'))
  for (const level of ['H2', 'H3']) {
    blocks.forEach((heading, i) => {
      if (heading.tagName !== level) return
      const section: HTMLElement[] = []
      for (const el of blocks.slice(i + 1)) {
        if (el.tagName === 'H2' || (level === 'H3' && el.tagName === 'H3')) break
        section.push(el)
      }
      const cards = section.flatMap((el) =>
        el.matches('ul.entries') ? ([...el.children] as HTMLElement[]) : [],
      )
      if (cards.length && cards.every((c) => c.classList.contains('filter-hidden'))) {
        ;[heading, ...section].forEach((el) => el.classList.add('filter-hidden'))
      }
    })
  }
}

// Keep the filter in the address bar, so a filtered view can be shared.
function syncUrl() {
  const params = new URLSearchParams()
  if (agent.value) params.set('agent', agent.value)
  if (query.value.trim()) params.set('q', query.value.trim())
  if (hideUnmaintained.value) params.set('maintained', '1')
  if (freeOnly.value) params.set('free', '1')
  const search = params.toString()
  history.replaceState(history.state, '', location.pathname + (search ? `?${search}` : '') + location.hash)
}

function reset() {
  agent.value = ''
  query.value = ''
  hideUnmaintained.value = false
  freeOnly.value = false
}

async function init() {
  await nextTick()
  scan()
  apply()
}

onMounted(() => {
  measure()
  window.addEventListener('resize', measure)
  resizeObserver = new ResizeObserver(measure)
  watch(bar, (el) => el && resizeObserver?.observe(el), { immediate: true })
  const params = new URLSearchParams(location.search)
  agent.value = params.get('agent') ?? ''
  query.value = params.get('q') ?? ''
  hideUnmaintained.value = params.has('maintained')
  freeOnly.value = params.has('free')
  init()
})
onBeforeUnmount(() => {
  window.removeEventListener('resize', measure)
  resizeObserver?.disconnect()
})
watch(() => route.path, () => init().then(measure))
watch([agent, query, hideUnmaintained, freeOnly], apply)
</script>

<template>
  <div class="scroll-probe" :style="{ height: `${probeHeight}px` }" aria-hidden="true" />
  <div v-if="total" ref="bar" class="entry-filter" :style="filterTop === null ? undefined : { top: `${filterTop}px` }">
    <div class="row">
      <input v-model="query" class="search" type="search" placeholder="Filter the list…" aria-label="Filter the list" />
      <label><input v-model="hideUnmaintained" type="checkbox" /> Maintained only</label>
      <label><input v-model="freeOnly" type="checkbox" /> Free only</label>
      <span class="count">{{ shown }} of {{ total }}</span>
      <button v-if="shown !== total" class="reset" @click="reset">Clear</button>
    </div>
    <div class="row chips" :class="{ open: showAllAgents }" role="group" aria-label="Filter by agent">
      <button :class="{ active: !agent }" :aria-pressed="!agent" @click="agent = ''">All agents</button>
      <button
        v-for="a in visibleAgents"
        :key="a.name"
        :class="{ active: agent === a.name }"
        :aria-pressed="agent === a.name"
        @click="agent = agent === a.name ? '' : a.name"
      >
        {{ a.name }} <small>{{ a.count }}</small>
      </button>
      <button v-if="hiddenCount > 0" class="more" :aria-expanded="false" @click="showAllAgents = true">
        +{{ hiddenCount }} more
      </button>
      <button v-else-if="showAllAgents" class="more" :aria-expanded="true" @click="showAllAgents = false">
        Fewer
      </button>
    </div>
  </div>
</template>

<style scoped>
.entry-filter {
  position: sticky;
  top: var(--vp-nav-height);
  z-index: 5;
  margin-bottom: 24px;
  padding: 12px 0;
  background: var(--vp-c-bg);
  border-bottom: 1px solid var(--vp-c-divider);
  font-size: 13px;
}
/* Invisible: only its bottom edge matters, for the scroll offset. */
.scroll-probe {
  position: fixed;
  top: 0;
  left: 0;
  width: 1px;
  visibility: hidden;
  pointer-events: none;
}
.row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 14px;
}
.chips {
  margin-top: 10px;
  gap: 6px;
}
/* On phones the collapsed row scrolls sideways instead of wrapping. */
@media (max-width: 639px) {
  .chips:not(.open) {
    flex-wrap: nowrap;
    overflow-x: auto;
    scrollbar-width: none;
    mask-image: linear-gradient(90deg, #000 calc(100% - 32px), transparent);
  }
  .chips:not(.open)::-webkit-scrollbar {
    display: none;
  }
  .row .search {
    flex-basis: 100%;
  }
}
.search {
  flex: 1 1 200px;
  min-width: 0;
  padding: 7px 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  font-size: 14px;
}
.search:focus {
  border-color: var(--vp-c-brand-1);
  outline: none;
  box-shadow: 0 0 0 3px var(--vp-c-brand-soft);
}
label {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--vp-c-text-2);
  cursor: pointer;
  white-space: nowrap;
}
.count {
  color: var(--vp-c-text-3);
  font-variant-numeric: tabular-nums;
}
.reset {
  color: var(--vp-c-brand-1);
  font-weight: 500;
}
.chips button {
  flex: none;
  padding: 3px 11px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 999px;
  color: var(--vp-c-text-2);
  transition: border-color 0.2s, color 0.2s;
}
.chips button:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-text-1);
}
.chips button.active {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}
.chips .more {
  border-style: dashed;
  color: var(--vp-c-brand-1);
  font-weight: 500;
}
.chips button:focus-visible,
.reset:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}
input[type='checkbox'] {
  accent-color: var(--vp-c-brand-3);
}
.chips small {
  margin-left: 2px;
  color: var(--vp-c-text-3);
}
</style>
