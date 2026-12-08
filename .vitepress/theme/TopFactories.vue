<script setup lang="ts">
// The most-starred open-source factories, so a first-time visitor sees where
// to start before the full list. config.mts picks them from README.md and
// .vitepress/stars.json at build time.
import { computed } from 'vue'
import { useData } from 'vitepress'

type Factory = {
  name: string
  url: string
  stars: number
  starsLabel: string
  description: string
}

const { frontmatter } = useData()
const factories = computed<Factory[]>(() => frontmatter.value.topFactories ?? [])
const fetched = computed(() =>
  frontmatter.value.starsFetched
    ? new Date(frontmatter.value.starsFetched).toLocaleDateString('en-US', { dateStyle: 'medium', timeZone: 'UTC' })
    : '',
)
</script>

<template>
  <section v-if="factories.length" class="top" aria-labelledby="top-title">
    <div class="head">
      <h2 id="top-title" class="title">Most-starred factories</h2>
      <a class="all" href="#open-source-factories">All open-source factories</a>
    </div>
    <p class="note">Ranked by GitHub stars<span v-if="fetched">, counted {{ fetched }}</span>. Unmaintained projects are left out.</p>
    <ol class="rows">
      <li v-for="(f, i) in factories" :key="f.url" class="row">
        <span class="rank" aria-hidden="true">{{ i + 1 }}</span>
        <div class="body">
          <div class="line">
            <a class="name" :href="f.url" target="_blank" rel="noreferrer">{{ f.name }}</a>
            <span class="stars" role="img" :aria-label="`${f.stars.toLocaleString('en-US')} GitHub stars`">
              <span class="star-icon" />{{ f.starsLabel }}
            </span>
          </div>
          <p class="desc">{{ f.description }}</p>
        </div>
      </li>
    </ol>
  </section>
</template>

<style scoped>
.top {
  margin: 0 0 36px;
}
.head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 4px 16px;
}
.title {
  margin: 0;
  font-size: 22px;
  font-weight: 700;
  letter-spacing: -0.015em;
  line-height: 1.3;
  color: var(--vp-c-text-1);
}
.all {
  font-size: 14px;
  font-weight: 500;
  color: var(--vp-c-brand-1);
  text-decoration: none;
}
.all:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}
.note {
  margin: 2px 0 10px;
  font-size: 13px;
  color: var(--vp-c-text-2);
}
.rows {
  margin: 0;
  padding: 0;
  list-style: none;
  border-top: 1px solid var(--vp-c-divider);
}
.row {
  position: relative;
  display: grid;
  grid-template-columns: 28px 1fr;
  gap: 0 12px;
  padding: 11px 8px 11px 4px;
  border-bottom: 1px solid var(--vp-c-divider);
  transition: background-color 0.2s;
}
.row:hover {
  background: var(--vp-c-bg-soft);
}
.row:has(.name:focus-visible) {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: -2px;
}
.rank {
  padding-top: 1px;
  font-size: 15px;
  font-weight: 600;
  line-height: 1.5;
  text-align: right;
  color: var(--vp-c-text-2);
  font-variant-numeric: tabular-nums;
}
.line {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
}
.name {
  font-size: 16px;
  font-weight: 650;
  line-height: 1.5;
  color: var(--vp-c-text-1);
  text-decoration: none;
}
/* The name's link covers the whole row. */
.name::after {
  content: '';
  position: absolute;
  inset: 0;
}
.name:focus-visible {
  outline: none;
}
.row:hover .name {
  color: var(--vp-c-brand-1);
}
.stars {
  display: inline-flex;
  flex: none;
  align-items: center;
  gap: 5px;
  font-size: 13px;
  font-weight: 600;
  color: var(--vp-c-text-2);
  font-variant-numeric: tabular-nums;
}
.desc {
  margin: 2px 0 0;
  max-width: 62ch;
  font-size: 14px;
  line-height: 1.55;
  color: var(--vp-c-text-2);
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
@media (max-width: 639px) {
  .desc {
    -webkit-line-clamp: 2;
  }
  .row {
    grid-template-columns: 20px 1fr;
    gap: 0 10px;
  }
}
</style>
