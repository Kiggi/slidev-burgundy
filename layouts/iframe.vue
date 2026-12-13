<!-- iframe: a web page fills the slide, in a browser frame. Frontmatter: `url`, `scale`. Tone: light. -->
<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps({
  tone: { type: String, default: 'light' },
  url: { type: String, required: true },
  scale: { type: Number },
  class: { type: String },
})
const inv = computed(() => `${(1 / (props.scale || 1)) * 100}%`)
</script>

<template>
  <div class="slidev-layout burgundy b-iframe" :class="`tone-${tone}`">
    <div class="b-frame b-frame-full">
      <div class="b-frame-bar">
        <span class="b-frame-dot" /><span class="b-frame-dot" /><span class="b-frame-dot" />
        <span class="b-frame-url">{{ url }}</span>
      </div>
      <div class="b-frame-body">
        <div class="absolute inset-0" :style="{ width: inv, height: inv }">
          <iframe class="slidev-layout-iframe" :src="url" :style="scale ? { '--slidev-iframe-scale': scale } : {}" />
        </div>
      </div>
    </div>
    <SlideFooter />
  </div>
</template>

<style>
.b-iframe .b-frame-full { flex: 1; }
</style>
