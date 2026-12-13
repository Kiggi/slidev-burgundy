<!--
  image-left: picture on the left, content on the right.
  Frontmatter: `image`, `backgroundSize` (default cover), tone (default light).
-->
<script setup lang="ts">
import { computed } from 'vue'
import { backgroundStyle } from '../utils/background'

const props = defineProps({
  tone: { type: String, default: 'light' },
  image: { type: String },
  backgroundSize: { type: String, default: 'cover' },
  class: { type: String },
})
const style = computed(() => props.image ? backgroundStyle(props.image, props.backgroundSize) : {})
</script>

<template>
  <div class="slidev-layout burgundy b-image-side b-image-left" :class="`tone-${tone}`">
    <div class="b-side-media b-media" :style="style">
      <span v-if="!image" class="b-media-hint">Image</span>
    </div>
    <div class="b-side-body" :class="$props.class"><slot /></div>
    <SlideFooter />
  </div>
</template>

<style>
.b-image-side .b-side-media { position: absolute; top: 0; bottom: 0; width: 440px; }
.b-image-left .b-side-media { left: 0; }
.b-image-right .b-side-media { right: 0; }
.b-image-side .b-side-body { flex: 1; display: flex; flex-direction: column; justify-content: center; }
.b-image-left .b-side-body { margin-left: 440px; }
.b-image-right .b-side-body { margin-right: 440px; padding-right: 48px; }
.b-image-left .b-foot { left: 504px; }
.b-image-right .b-foot { right: 504px; }
</style>
