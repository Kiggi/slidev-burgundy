<!--
  two-cols: two columns. The default slot is the left column; `::right::` starts the right one.
  Frontmatter: tone (default light).
-->
<script setup lang="ts">
defineProps({
  tone: { type: String, default: 'light' },
  class: { type: String },
  layoutClass: { type: String },
})
</script>

<template>
  <div class="slidev-layout burgundy b-two-cols" :class="[`tone-${tone}`, layoutClass]">
    <div class="b-cols">
      <div class="col-left" :class="$props.class"><slot /></div>
      <div class="col-right" :class="$props.class"><slot name="right" /></div>
    </div>
    <SlideFooter />
  </div>
</template>

<style>
.b-two-cols .b-cols { display: grid; grid-template-columns: 1fr 1fr; gap: 64px; flex: 1; min-height: 0; }
</style>
