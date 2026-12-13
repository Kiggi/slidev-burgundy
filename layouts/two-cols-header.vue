<!--
  two-cols-header: a header across the top, then two columns.
  Slots: default (header), `::left::`, `::right::`, `::bottom::`. Tone: dark.
-->
<script setup lang="ts">
defineProps({
  tone: { type: String, default: 'dark' },
  class: { type: String },
  layoutClass: { type: String },
})
</script>

<template>
  <div class="slidev-layout burgundy b-two-cols-header" :class="[`tone-${tone}`, layoutClass]">
    <div class="col-header"><slot /></div>
    <div class="b-cols">
      <div class="col-left" :class="$props.class"><slot name="left" /></div>
      <div class="col-right" :class="$props.class"><slot name="right" /></div>
    </div>
    <div class="col-bottom" :class="$props.class"><slot name="bottom" /></div>
    <SlideFooter />
  </div>
</template>

<style>
.b-two-cols-header .b-cols { margin-top: auto; display: grid; grid-template-columns: 1fr 1fr; gap: 64px; }
.b-two-cols-header .col-left, .b-two-cols-header .col-right { border-top: 1px solid var(--b-line); padding-top: 16px; }
.b-two-cols-header .col-bottom:empty { display: none; }
.b-two-cols-header .col-bottom { margin-top: 16px; }
</style>
