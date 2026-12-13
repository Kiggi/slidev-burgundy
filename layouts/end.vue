<!-- end: the last slide. With no content it says "Thank you". Tone: wine. -->
<script setup lang="ts">
defineProps({
  tone: { type: String, default: 'wine' },
})
</script>

<template>
  <div class="slidev-layout burgundy b-end" :class="`tone-${tone}`">
    <slot><h1>Thank you</h1></slot>
  </div>
</template>

<style>
.b-end { justify-content: center; align-items: center; text-align: center; }
.b-end h1 { font-size: 68px; }
.b-end h1::after { content: ""; display: block; width: 60px; height: 2px; background: var(--b-taupe); margin: 24px auto 20px; }
.b-end h1 + p { font-size: 18px; }
</style>
