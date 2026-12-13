<!--
  agenda: table of contents.
  Frontmatter: `items`, a list of { title, text }. Write the slide title in the content. Tone: light.
-->
<script setup lang="ts">
defineProps({
  tone: { type: String, default: 'light' },
  items: { type: Array as () => { title: string, text?: string }[], default: () => [] },
})
</script>

<template>
  <div class="slidev-layout burgundy b-agenda" :class="`tone-${tone}`">
    <slot />
    <div class="b-agenda-grid" :style="{ gridTemplateColumns: `repeat(${Math.min(items.length, 4) || 1}, 1fr)` }">
      <div v-for="(item, i) in items" :key="i" class="b-agenda-item">
        <span class="b-agenda-num">{{ String(i + 1).padStart(2, '0') }}</span>
        <h3>{{ item.title }}</h3>
        <p v-if="item.text">{{ item.text }}</p>
      </div>
    </div>
    <SlideFooter />
  </div>
</template>

<style>
.b-agenda .b-agenda-grid { margin-top: auto; display: grid; gap: 24px; row-gap: 28px; }
.b-agenda .b-agenda-item { border-top: 1px solid var(--b-line); padding-top: 16px; display: flex; flex-direction: column; gap: 6px; }
.b-agenda .b-agenda-item h3 { margin: 0; }
.b-agenda .b-agenda-num { font-family: var(--b-serif); font-size: 18px; color: var(--b-accent); }
.b-agenda .b-agenda-item p { margin: 0; }
</style>
