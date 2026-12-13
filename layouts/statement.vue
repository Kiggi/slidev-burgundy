<!-- statement: one bold idea. Use *italic* inside the h1 to colour a word. Tone: light. -->
<script setup lang="ts">
defineProps({
  tone: { type: String, default: 'light' },
})
</script>

<template>
  <div class="slidev-layout burgundy b-statement" :class="`tone-${tone}`">
    <div class="spacer" />
    <div class="b-statement-body"><slot /></div>
    <div class="spacer" />
    <SlideFooter />
  </div>
</template>

<style>
.b-statement .b-statement-body { max-width: 740px; }
.b-statement h1 { font-size: 46px; line-height: 1.1; }
.b-statement h1 em { color: var(--b-accent); }
</style>
