<!--
  stats: several key figures.
  Frontmatter: `stats`, a list of { value, label, cite? }.
  `cite` is a reference id (or several, comma-separated), shown as [n] after the label. Write the slide title in the content. Tone: dark.
-->
<script setup lang="ts">
defineProps({
  tone: { type: String, default: 'dark' },
  stats: { type: Array as () => { value: string, label: string, cite?: string }[], default: () => [] },
})
</script>

<template>
  <div class="slidev-layout burgundy b-stats" :class="`tone-${tone}`">
    <slot />
    <div class="b-stats-grid" :style="{ gridTemplateColumns: `repeat(${stats.length || 1}, 1fr)` }">
      <div v-for="(s, i) in stats" :key="i" class="b-stat">
        <span class="b-stat-num">{{ s.value }}</span>
        <p>{{ s.label }}<Cite v-if="s.cite" :id="s.cite" /></p>
      </div>
    </div>
    <SlideFooter />
  </div>
</template>

<style>
.b-stats .b-stats-grid { margin-top: auto; display: grid; gap: 24px; }
.b-stats .b-stat { border-top: 1px solid var(--b-taupe); padding-top: 16px; display: flex; flex-direction: column; gap: 8px; }
.b-stats .b-stat-num { font-family: var(--b-serif); font-size: 72px; line-height: 1; letter-spacing: -0.03em; color: var(--b-taupe); }
.b-stats .b-stat p { margin: 0; }
</style>
