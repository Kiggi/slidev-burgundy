<!-- center: content centred on the slide. Tone: dark. -->
<script setup lang="ts">
defineProps({
  tone: { type: String, default: 'dark' },
})
</script>

<template>
  <div class="slidev-layout burgundy b-center" :class="`tone-${tone}`">
    <div class="b-center-body"><slot /></div>
    <SlideFooter />
  </div>
</template>

<style>
.b-center { justify-content: center; align-items: center; text-align: center; }
.b-center .b-center-body { max-width: 680px; }
.b-center h1 + p { font-size: 18px; line-height: 1.4; }
</style>
