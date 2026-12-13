<!--
  intro: introduce the talk and the speaker.
  Frontmatter: `meta`, a list of { label, value } (for example Presenter, Role, Contact). Tone: light.
-->
<script setup lang="ts">
defineProps({
  tone: { type: String, default: 'light' },
  meta: { type: Array as () => { label: string, value: string }[], default: () => [] },
})
</script>

<template>
  <div class="slidev-layout burgundy b-intro" :class="`tone-${tone}`">
    <div class="spacer" />
    <div class="b-intro-body"><slot /></div>
    <div v-if="meta.length" class="b-meta" :style="{ gridTemplateColumns: `repeat(${meta.length}, 1fr)` }">
      <div v-for="(m, i) in meta" :key="i" class="b-meta-item">
        <span class="b-meta-label">{{ m.label }}</span>
        <span class="b-meta-value">{{ m.value }}</span>
      </div>
    </div>
    <SlideFooter />
  </div>
</template>

<style>
.b-intro h1 { max-width: 720px; }
.b-intro h1 + p { font-size: 18px; line-height: 1.4; max-width: 560px; }
.b-meta { display: grid; gap: 24px; margin-top: 28px; }
.b-meta-item { border-top: 1px solid var(--b-line); padding-top: 12px; display: flex; flex-direction: column; gap: 4px; }
.b-meta-label { font-size: 11px; font-weight: 700; letter-spacing: 0.15em; text-transform: uppercase; color: var(--b-accent); }
.b-meta-value { font-size: 15px; color: var(--b-fg); }
</style>
