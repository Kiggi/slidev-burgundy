<!--
  comparison: before and after, or pros and cons.
  Slots: default (title), `::left::`, `::right::`. Frontmatter: `leftLabel` (default Before),
  `rightLabel` (default After). Tone: dark.
-->
<script setup lang="ts">
defineProps({
  tone: { type: String, default: 'dark' },
  leftLabel: { type: String, default: 'Before' },
  rightLabel: { type: String, default: 'After' },
})
</script>

<template>
  <div class="slidev-layout burgundy b-comparison" :class="`tone-${tone}`">
    <slot />
    <div class="b-compare">
      <div class="b-compare-col b-before">
        <span class="b-compare-tag">{{ leftLabel }}</span>
        <slot name="left" />
      </div>
      <div class="b-compare-col b-after">
        <span class="b-compare-tag">{{ rightLabel }}</span>
        <slot name="right" />
      </div>
    </div>
    <SlideFooter />
  </div>
</template>

<style>
.b-comparison .b-compare { margin-top: auto; display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
.b-comparison .b-compare-col { padding: 24px; }
.b-comparison .b-before { background: var(--b-panel); border-top: 3px solid var(--b-stone); }
.b-comparison .b-after { background: var(--b-wine); border-top: 3px solid var(--b-taupe); }
.b-comparison .b-compare-tag { display: block; font-size: 11px; font-weight: 700; letter-spacing: 0.2em; text-transform: uppercase; color: var(--b-taupe); margin-bottom: 8px; }
.b-comparison .b-compare-col ul { list-style: none; padding: 0; margin: 0; }
.b-comparison .b-compare-col li { border-top: 1px solid rgba(169, 146, 125, 0.35); padding: 8px 0; }
.b-comparison .b-after li, .b-comparison .b-after p { color: #e6d9d3; }
</style>
