<!--
  Simple bar chart in the Burgundy colours.
  <BarChart :data="[{ label: 'Q1', value: 12 }, { label: 'Q2', value: 18 }]" :highlight="1" />
  `highlight` is the index of the bar to draw in bordeaux (default: the last bar).
-->
<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  data: { label: string, value: number, display?: string }[]
  highlight?: number
  height?: number
}>(), {
  height: 220,
})

const max = computed(() => Math.max(...props.data.map(d => d.value), 1))
const hi = computed(() => props.highlight ?? props.data.length - 1)
</script>

<template>
  <div class="b-chart">
    <div class="b-bars" :style="{ height: `${height}px`, gridTemplateColumns: `repeat(${data.length}, 1fr)` }">
      <div v-for="(d, i) in data" :key="i" class="b-bar-col">
        <span class="b-bar-val">{{ d.display ?? d.value }}</span>
        <div class="b-bar" :class="{ hi: i === hi }" :style="{ height: `${(d.value / max) * (height - 28)}px` }" />
      </div>
    </div>
    <div class="b-bar-labels" :style="{ gridTemplateColumns: `repeat(${data.length}, 1fr)` }">
      <span v-for="(d, i) in data" :key="i">{{ d.label }}</span>
    </div>
  </div>
</template>

<style scoped>
.b-bars { display: grid; gap: 16px; align-items: end; border-bottom: 1px solid var(--b-line); }
.b-bar-col { display: flex; flex-direction: column; align-items: center; gap: 6px; }
.b-bar { width: 100%; background: #8c7763; }
.b-bar.hi { background: var(--b-wine); }
.tone-dark .b-bar, .tone-wine .b-bar { background: var(--b-stone); }
.tone-dark .b-bar.hi, .tone-wine .b-bar.hi { background: var(--b-taupe); }
.b-bar-val { font-size: 12px; font-weight: 700; color: var(--b-fg); }
.b-bar-labels { display: grid; gap: 16px; margin-top: 8px; }
.b-bar-labels span { font-size: 12px; text-align: center; color: var(--b-soft); }
</style>
