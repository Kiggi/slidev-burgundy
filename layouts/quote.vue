<!-- quote: a quotation. Write the quote as an h1 (or a > blockquote) and the attribution as a paragraph. Tone: wine. -->
<script setup lang="ts">
defineProps({
  tone: { type: String, default: 'wine' },
})
</script>

<template>
  <div class="slidev-layout burgundy b-quote" :class="`tone-${tone}`">
    <div class="spacer" />
    <div class="b-quote-body"><slot /></div>
    <div class="spacer" />
    <SlideFooter />
  </div>
</template>

<style>
.b-quote h1::before, .b-quote blockquote::before { content: "\201C"; display: block; font-style: normal; font-size: 72px; line-height: 0.8; height: 40px; color: var(--b-taupe); }
.b-quote .b-quote-body { max-width: 760px; margin-top: 12px; }
.b-quote h1, .b-quote blockquote { font-style: italic; font-family: var(--b-serif); font-size: 40px; line-height: 1.12; border: none; padding: 0; color: var(--b-fg); }
.b-quote h1 + p, .b-quote blockquote + p { margin-top: 28px; font-size: 14px; }
</style>
