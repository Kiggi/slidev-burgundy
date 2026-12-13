<!--
  code: code next to its explanation.
  Slots: default (title and text, left), `::right::` (the code block). Tone: dark.
-->
<script setup lang="ts">
defineProps({
  tone: { type: String, default: 'dark' },
})
</script>

<template>
  <div class="slidev-layout burgundy b-code" :class="`tone-${tone}`">
    <div class="b-code-grid">
      <div class="b-code-text"><slot /></div>
      <div class="b-code-block"><slot name="right" /></div>
    </div>
    <SlideFooter />
  </div>
</template>

<style>
.b-code .b-code-grid { flex: 1; display: grid; grid-template-columns: 280px 1fr; gap: 48px; align-items: start; min-height: 0; }
.b-code .b-code-block { --slidev-code-background: #f2f4f3; border-left: 3px solid var(--b-taupe); }
.b-code .b-code-block .slidev-code { margin: 0; padding: 20px 24px; font-size: 13px; }
</style>
