<script setup lang="ts">
// Header for the home page: what the list is, how big it is, and when it changed.
// The numbers come from config.mts, which counts them in the README at build time.
import { computed } from 'vue'
import { useData } from 'vitepress'

const { frontmatter, page, site } = useData()
const updated = computed(() =>
  page.value.lastUpdated
    ? new Date(page.value.lastUpdated).toLocaleDateString('en-US', { dateStyle: 'medium' })
    : '',
)
</script>

<template>
  <header v-if="frontmatter.hero" class="hero">
    <h1 class="title">Awesome Software Factories</h1>
    <p class="tagline">{{ site.description }}</p>
    <ul class="stats">
      <li><strong>{{ frontmatter.entryCount }}</strong> entries</li>
      <li><strong>{{ frontmatter.sectionCount }}</strong> sections</li>
      <li v-if="updated">Updated <strong>{{ updated }}</strong></li>
    </ul>
  </header>
</template>

<style scoped>
.hero {
  position: relative;
  margin: 8px 0 28px;
  padding: 26px 32px 24px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 20px;
  overflow: hidden;
  background:
    radial-gradient(120% 140% at 100% 0%, var(--vp-c-brand-soft) 0%, transparent 55%),
    linear-gradient(var(--vp-c-bg-soft), var(--vp-c-bg-soft));
}
/* Faint grid, like a factory floor plan. */
.hero::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(var(--vp-c-divider) 1px, transparent 1px),
    linear-gradient(90deg, var(--vp-c-divider) 1px, transparent 1px);
  background-size: 28px 28px;
  mask-image: linear-gradient(120deg, transparent 35%, #000 100%);
  opacity: 0.5;
  pointer-events: none;
}
.hero > * {
  position: relative;
}
.title {
  margin: 0;
  font-size: clamp(30px, 4.2vw, 40px);
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.03em;
  text-wrap: balance;
  color: var(--vp-c-text-1);
}
.tagline {
  max-width: 600px;
  margin: 10px 0 0;
  font-size: 16px;
  line-height: 1.55;
  color: var(--vp-c-text-2);
}
.stats {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 18px;
  margin: 14px 0 0;
  padding: 0;
  list-style: none;
  font-size: 13px;
  color: var(--vp-c-text-2);
}
.stats strong {
  color: var(--vp-c-text-1);
  font-variant-numeric: tabular-nums;
}
@media (max-width: 640px) {
  .hero {
    padding: 22px 20px 20px;
  }
  .tagline {
    font-size: 15px;
  }
}
</style>
