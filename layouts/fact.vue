<!-- fact: one number, shown big. Write the number as an h1 and the explanation as a paragraph. Tone: wine. -->
<script setup lang="ts">
defineProps({
  tone: { type: String, default: 'wine' },
})
</script>

<template>
  <div class="slidev-layout burgundy b-fact" :class="`tone-${tone}`">
    <div class="spacer" />
    <div class="b-fact-body"><slot /></div>
    <div class="spacer" />
    <SlideFooter />
  </div>
</template>

<style>
.b-fact h1 { font-size: 160px; line-height: 1; letter-spacing: -0.04em; color: var(--b-taupe); margin-bottom: 16px; }
.b-fact h1 + p { font-size: 18px; line-height: 1.4; color: var(--b-fg); max-width: 560px; }
</style>
