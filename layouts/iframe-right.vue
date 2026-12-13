<!-- iframe-right: a web page on the right, content on the left. Frontmatter: `url`, `scale`. Tone: light. -->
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
  <div class="slidev-layout burgundy b-iframe-side b-iframe-right" :class="`tone-${tone}`">
    <div class="b-iframe-grid">
      <div class="b-side-body" :class="$props.class"><slot /></div>
      <div class="b-frame ">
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
    </div>
    <SlideFooter />
  </div>
</template>

<style>
.b-iframe-side .b-iframe-grid { flex: 1; display: grid; grid-template-columns: 1fr 1fr; gap: 48px; min-height: 0; }
.b-iframe-side .b-side-body { display: flex; flex-direction: column; justify-content: center; }
</style>
