<script setup lang="ts">
// Header for the home page: what the list is, how big it is, and when it changed.
// The numbers come from config.mts, which counts them in the README at build time.
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'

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
    <div class="actions">
      <a class="btn primary" href="#open-source-factories">Browse the list</a>
      <a class="btn" :href="withBase('/contributing')">Suggest an entry</a>
    </div>
  </header>
</template>

<style scoped>
.hero {
  position: relative;
  margin: 8px 0 28px;
  padding: 40px 36px 36px;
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
  font-size: clamp(32px, 5vw, 48px);
  font-weight: 800;
  line-height: 1.08;
  letter-spacing: -0.03em;
  text-wrap: balance;
  color: var(--vp-c-text-1);
}
.tagline {
  max-width: 620px;
  margin: 16px 0 0;
  font-size: 17px;
  line-height: 1.6;
  color: var(--vp-c-text-2);
}
.stats {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 22px 0 0;
  padding: 0;
  list-style: none;
}
.stats li {
  padding: 4px 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 999px;
  background: var(--vp-c-bg);
  font-size: 13px;
  color: var(--vp-c-text-2);
}
.stats strong {
  color: var(--vp-c-text-1);
  font-variant-numeric: tabular-nums;
}
.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 26px;
}
.btn {
  padding: 9px 18px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  background: var(--vp-c-bg);
  font-size: 14px;
  font-weight: 600;
  color: var(--vp-c-text-1);
  text-decoration: none;
  transition: border-color 0.2s, background 0.2s;
}
.btn:hover {
  border-color: var(--vp-c-brand-1);
}
.btn:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}
.btn.primary {
  border-color: var(--vp-c-brand-3);
  background: var(--vp-c-brand-3);
  color: var(--vp-c-white);
}
.btn.primary:hover {
  border-color: var(--vp-c-brand-2);
  background: var(--vp-c-brand-2);
}
@media (max-width: 640px) {
  .hero {
    padding: 28px 22px 24px;
  }
}
</style>
