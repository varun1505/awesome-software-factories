import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import EntryFilter from './EntryFilter.vue'
import Hero from './Hero.vue'
import TopFactories from './TopFactories.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  // The hero, the most-starred factories and the filter bar sit above the page
  // content. They are siblings, not wrapped together, so the filter bar stays
  // sticky for the whole page.
  Layout: () =>
    h(DefaultTheme.Layout, null, { 'doc-before': () => [h(Hero), h(TopFactories), h(EntryFilter)] }),
}
