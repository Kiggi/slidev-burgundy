<!--
  timeline: milestones or process steps.
  Frontmatter: `steps`, a list of { when, title, text }. Write the slide title in the content. Tone: dark.
-->
<script setup lang="ts">
defineProps({
  tone: { type: String, default: 'dark' },
  steps: { type: Array as () => { when?: string, title: string, text?: string }[], default: () => [] },
})
</script>

<template>
  <div class="slidev-layout burgundy b-timeline" :class="`tone-${tone}`">
    <slot />
    <div class="b-steps" :style="{ gridTemplateColumns: `repeat(${steps.length || 1}, 1fr)` }">
      <div v-for="(s, i) in steps" :key="i" class="b-step">
        <span v-if="s.when" class="b-step-when">{{ s.when }}</span>
        <h3>{{ s.title }}</h3>
        <p v-if="s.text">{{ s.text }}</p>
      </div>
    </div>
    <SlideFooter />
  </div>
</template>

<style>
.b-timeline .b-steps { margin-top: auto; display: grid; gap: 24px; }
.b-timeline .b-step { position: relative; border-top: 1px solid var(--b-taupe); padding-top: 20px; display: flex; flex-direction: column; gap: 4px; }
.b-timeline .b-step::before { content: ""; position: absolute; top: -6px; left: 0; width: 11px; height: 11px; border-radius: 50%; background: var(--b-taupe); }
.b-timeline .b-step h3 { margin: 0; }
.b-timeline .b-step-when { font-size: 11px; font-weight: 700; letter-spacing: 0.15em; text-transform: uppercase; color: var(--b-taupe); }
.b-timeline .b-step p { margin: 0; }
</style>
