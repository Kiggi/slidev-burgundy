<!--
  image-caption: a full-bleed photo with a headline over it. A shade keeps the text readable.
  Frontmatter: `image`, `backgroundSize`. Tone: dark.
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
  <div class="slidev-layout burgundy b-image-caption b-on-image" :class="`tone-${tone}`">
    <div class="b-bleed b-media" :style="style">
      <span v-if="!image" class="b-media-hint b-hint-top">Full-bleed image</span>
    </div>
    <div class="b-shade" />
    <div class="b-image-body" :class="$props.class"><slot /></div>
    <SlideFooter />
  </div>
</template>

<style>
.b-on-image .b-bleed { position: absolute; inset: 0; }
.b-on-image .b-image-body { position: relative; margin-top: auto; }
.b-on-image .b-foot { color: var(--b-smoke); }
.b-image-caption .b-shade { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(10, 9, 8, 0) 25%, rgba(10, 9, 8, 0.88) 100%); }
.b-image-caption .b-hint-top { position: absolute; top: 120px; }
.b-image-caption h1 { max-width: 660px; color: var(--b-smoke); }
.b-image-caption h1 + p { font-size: 18px; color: #e6d9d3; }
</style>
