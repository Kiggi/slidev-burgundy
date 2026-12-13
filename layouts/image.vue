<!--
  image: a picture covering the whole slide. Frontmatter: `image`, `backgroundSize` (default cover).
  Content you add sits on top, in light text. Tone: dark.
-->
<script setup lang="ts">
import { computed } from 'vue'
import { backgroundStyle } from '../utils/background'

const props = defineProps({
  tone: { type: String, default: 'dark' },
  image: { type: String },
  backgroundSize: { type: String, default: 'cover' },
  class: { type: String },
})
const style = computed(() => props.image ? backgroundStyle(props.image, props.backgroundSize) : {})
</script>

<template>
  <div class="slidev-layout burgundy b-image b-on-image" :class="`tone-${tone}`">
    <div class="b-bleed b-media" :style="style">
      <span v-if="!image" class="b-media-hint">Full-bleed image</span>
    </div>
    <div class="b-image-body" :class="$props.class"><slot /></div>
    <SlideFooter />
  </div>
</template>

<style>
.b-on-image .b-bleed { position: absolute; inset: 0; }
.b-on-image .b-image-body { position: relative; margin-top: auto; }
.b-on-image .b-foot { color: var(--b-smoke); }
</style>
