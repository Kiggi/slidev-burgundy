<!--
  section: opens a new part of the talk.
  Frontmatter: `number` (shown big above the title, for example "01"), tone (default wine).
-->
<script setup lang="ts">
defineProps({
  tone: { type: String, default: 'wine' },
  number: { type: [String, Number] },
})
</script>

<template>
  <div class="slidev-layout burgundy b-section" :class="`tone-${tone}`">
    <div class="spacer" />
    <p v-if="number != null" class="b-big-num">{{ number }}</p>
    <slot />
    <SlideFooter />
  </div>
</template>

<style>
.b-section .b-big-num { font-family: var(--b-serif); font-size: 72px; line-height: 1; color: var(--b-taupe); margin: 0 0 12px; }
.b-section h1 { margin-bottom: 16px; }
.b-section h1 + p { font-size: 18px; line-height: 1.4; max-width: 560px; }
</style>
