<!--
  Inline citation: <Cite id="oidc-core" /> shows [1], the number that entry has on the
  `references` slide. Give the entries an `id` in that slide's frontmatter.
  Several at once: <Cite id="oidc-core, rfc6749" /> shows [1, 2].
  A plain number also works: <Cite n="3" />.
  Numbers count across every references slide in the deck, the same way the layout does.
  Clicking the citation jumps to the slide that lists the entry.
  An id that matches no entry shows [?].
-->
<script setup lang="ts">
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
import { referenceIndex } from '../utils/references'

const props = defineProps({
  id: { type: String, default: '' },
  n: { type: [String, Number], default: '' },
})

const { $slidev } = useSlideContext()

interface Hit { num: string, slide?: number }

const index = computed(() => referenceIndex($slidev.nav.slides))

const hits = computed<Hit[]>(() => {
  if (props.n !== '')
    return String(props.n).split(',').map(s => ({ num: s.trim() }))
  return props.id.split(',').map(s => s.trim()).filter(Boolean)
    .map((key): Hit => {
      const hit = index.value.get(key)
      return hit ? { num: String(hit.num), slide: hit.slide } : { num: '?' }
    })
})

const target = computed(() => hits.value.find(h => h.slide)?.slide)
const missing = computed(() => hits.value.some(h => h.num === '?'))

function go() {
  if (target.value)
    $slidev.nav.go(target.value)
}
</script>

<template>
  <span
    class="b-cite"
    :class="{ 'b-cite-missing': missing, 'b-cite-link': target }"
    :title="missing ? `No reference with id: ${id}` : undefined"
    @click="go"
  >[{{ hits.map(h => h.num).join(', ') }}]</span>
</template>

<style>
.b-cite {
  font-family: var(--b-sans);
  font-size: 0.8em;
  font-weight: 600;
  color: var(--b-accent);
  white-space: nowrap;
  vertical-align: 0.1em;
  margin-left: 0.15em;
}
.b-cite-link { cursor: pointer; }
.b-cite-missing { color: #c0392b; }
</style>
