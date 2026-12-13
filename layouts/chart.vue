<!--
  chart: a data slide with a bar chart and a takeaway.
  Frontmatter: `data`, a list of { label, value, display? }; `highlight` (index of the bar to emphasise,
  default the last one); `big` (a headline figure under the takeaway).
  Slots: default (title and takeaway, left), `::chart::` (your own chart in place of the bars). Tone: light.
-->
<script setup lang="ts">
defineProps({
  tone: { type: String, default: 'light' },
  data: { type: Array as () => { label: string, value: number, display?: string }[], default: () => [] },
  highlight: { type: Number },
  big: { type: String },
})
</script>

<template>
  <div class="slidev-layout burgundy b-chart-layout" :class="`tone-${tone}`">
    <div class="b-chart-grid">
      <div class="b-chart-text">
        <slot />
        <p v-if="big" class="b-chart-big">{{ big }}</p>
      </div>
      <div class="b-chart-area">
        <slot name="chart">
          <BarChart v-if="data.length" :data="data" :highlight="highlight" />
        </slot>
      </div>
    </div>
    <SlideFooter />
  </div>
</template>

<style>
.b-chart-layout .b-chart-grid { flex: 1; display: grid; grid-template-columns: 280px 1fr; gap: 48px; align-items: end; }
.b-chart-layout .b-chart-text { align-self: stretch; display: flex; flex-direction: column; }
.b-chart-layout .b-chart-big { margin-top: auto; margin-bottom: 0; font-family: var(--b-serif); font-size: 64px; line-height: 1; letter-spacing: -0.03em; color: var(--b-accent); }
</style>
