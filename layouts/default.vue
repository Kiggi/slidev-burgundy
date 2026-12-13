<!-- default: a title and any content. Tone: light (set `tone: dark` or `tone: wine` to change). -->
<script setup lang="ts">
defineProps({
  tone: { type: String, default: 'light' },
})
</script>

<template>
  <div class="slidev-layout burgundy b-default" :class="`tone-${tone}`">
    <slot />
    <SlideFooter />
  </div>
</template>
