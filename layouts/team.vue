<!--
  team: the people behind the work.
  Frontmatter: `people`, a list of { name, role, image?, initials? }. Write the slide title in the content.
  Tone: light.
-->
<script setup lang="ts">
import { backgroundStyle } from '../utils/background'

defineProps({
  tone: { type: String, default: 'light' },
  people: { type: Array as () => { name: string, role?: string, image?: string, initials?: string }[], default: () => [] },
})

function initialsOf(name: string) {
  return name.replace(/[^\p{L}\s]/gu, '').split(/\s+/).filter(Boolean).map(w => w[0]).join('').slice(0, 2).toUpperCase()
}
</script>

<template>
  <div class="slidev-layout burgundy b-team" :class="`tone-${tone}`">
    <slot />
    <div class="b-people" :style="{ gridTemplateColumns: `repeat(${Math.min(people.length, 4) || 1}, 1fr)` }">
      <div v-for="(p, i) in people" :key="i" class="b-person">
        <div class="b-avatar" :style="p.image ? backgroundStyle(p.image) : {}">
          <span v-if="!p.image">{{ p.initials ?? initialsOf(p.name) }}</span>
        </div>
        <h3>{{ p.name }}</h3>
        <p v-if="p.role">{{ p.role }}</p>
      </div>
    </div>
    <SlideFooter />
  </div>
</template>

<style>
.b-team .b-people { margin-top: auto; display: grid; gap: 24px; }
.b-team .b-avatar { width: 100px; height: 100px; border-radius: 50%; background-color: var(--b-stone); display: flex; align-items: center; justify-content: center; margin-bottom: 14px; }
.b-team .b-avatar span { font-family: var(--b-serif); font-size: 32px; color: var(--b-smoke); }
.b-team .b-person h3 { margin-bottom: 2px; }
.b-team .b-person p { margin: 0; }
</style>
