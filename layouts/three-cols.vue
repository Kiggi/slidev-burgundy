<!--
  three-cols: three cards side by side, for features or pillars.
  Slots: default (title), `::left::`, `::center::`, `::right::`. Tone: light.
-->
<script setup lang="ts">
defineProps({
  tone: { type: String, default: 'light' },
})
</script>

<template>
  <div class="slidev-layout burgundy b-three-cols" :class="`tone-${tone}`">
    <slot />
    <div class="b-cards">
      <div class="b-card"><slot name="left" /></div>
      <div class="b-card"><slot name="center" /></div>
      <div class="b-card"><slot name="right" /></div>
    </div>
    <SlideFooter />
  </div>
</template>

<style>
.b-three-cols .b-cards { margin-top: auto; display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
.b-three-cols .b-card { background: var(--b-panel); border-top: 3px solid var(--b-accent); padding: 24px 20px; }
.b-three-cols .b-card p:last-child { margin-bottom: 0; }
.b-three-cols .b-card .b-icon { display: block; color: var(--b-accent); font-size: 26px; margin-bottom: 12px; }
</style>
