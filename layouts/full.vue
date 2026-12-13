<!-- full: content uses the whole slide, with no padding and no footer. Tone: dark. -->
<script setup lang="ts">
defineProps({
  tone: { type: String, default: 'dark' },
})
</script>

<template>
  <div class="slidev-layout burgundy b-full" :class="`tone-${tone}`">
    <slot />
  </div>
</template>

<style>
.slidev-layout.burgundy.b-full { padding: 0; }
</style>
