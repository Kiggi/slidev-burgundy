<!--
  cover: the title slide.
  Frontmatter: `image` (optional, fills the band on the right), `tone` (default dark),
  `footer` / `footerRight` (for example presenter and date).
  Write an h6 for the small label, an h1 for the title and a paragraph for the subtitle.
-->
<script setup lang="ts">
import { computed } from 'vue'
import { backgroundStyle } from '../utils/background'

const props = defineProps({
  tone: { type: String, default: 'dark' },
  image: { type: String },
})
const bandStyle = computed(() => props.image ? backgroundStyle(props.image) : {})
</script>

<template>
  <div class="slidev-layout burgundy b-cover" :class="`tone-${tone}`">
    <div class="b-band" :style="bandStyle" />
    <div class="b-cover-body">
      <slot />
    </div>
    <SlideFooter />
  </div>
</template>

<style>
.b-cover .b-band {
  position: absolute; top: 0; right: 0; width: 224px; height: 100%;
  background-color: var(--b-wine); border-left: 5px solid var(--b-taupe);
}
.b-cover .b-cover-body { margin-top: auto; width: 600px; position: relative; }
.b-cover h1 { font-size: 68px; line-height: 1.0; margin-bottom: 0; }
.b-cover h1::after { content: ""; display: block; width: 60px; height: 2px; background: var(--b-taupe); margin: 24px 0 20px; }
.b-cover h1 + p { font-size: 18px; line-height: 1.4; max-width: 560px; }
</style>
