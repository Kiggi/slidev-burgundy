<!--
  references: sources and further reading, numbered [1], [2], ...
  Frontmatter: `references`, a list of { id?, title, authors?, source?, year?, url? }, or plain strings.
  Cite an entry on any slide with <Cite id="..." />, which shows its number.
  Numbers run across the deck: a second references slide continues where the one before stopped,
  so split a long list over several slides. If the list runs into the footer, the slide shows a warning.
  `columns` sets the number of columns (default: 2 when there are more than four entries).
  Write the slide title in the content. Tone: light.
-->
<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useSlideContext } from '@slidev/client'
import { referenceOffset, type Reference } from '../utils/references'

const props = defineProps({
  tone: { type: String, default: 'light' },
  references: { type: Array as () => Reference[], default: () => [] },
  columns: { type: Number, default: 0 },
})

const cols = computed(() => props.columns || (props.references.length > 4 ? 2 : 1))

const { $slidev, $page } = useSlideContext()
const start = computed(() => referenceOffset($slidev.nav.slides, $page.value))

// Warn when the list reaches into the footer area, where the slide would cut it off.
const root = ref<HTMLElement>()
const list = ref<HTMLElement>()
const overflowing = ref(false)

function measure() {
  if (!root.value || !list.value)
    return
  const limit = root.value.clientHeight - Number.parseFloat(getComputedStyle(root.value).paddingBottom)
  overflowing.value = list.value.offsetTop + list.value.offsetHeight > limit + 1
}

let observer: ResizeObserver | undefined
onMounted(() => {
  measure()
  observer = new ResizeObserver(measure)
  observer.observe(list.value!)
  observer.observe(root.value!)
  document.fonts?.ready.then(measure)
})
onBeforeUnmount(() => observer?.disconnect())
watch(() => [props.references, cols.value], () => requestAnimationFrame(measure), { deep: true })

function shortUrl(url: string) {
  return url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')
}
</script>

<template>
  <div ref="root" class="slidev-layout burgundy b-references" :class="`tone-${tone}`">
    <slot />
    <ol ref="list" class="b-ref-list" :style="{ columnCount: cols }">
      <li v-for="(ref, i) in references" :key="i" class="b-ref">
        <span class="b-ref-num">[{{ start + i + 1 }}]</span>
        <div class="b-ref-body">
          <template v-if="typeof ref === 'string'">
            <span class="b-ref-title">{{ ref }}</span>
          </template>
          <template v-else>
            <span v-if="ref.authors" class="b-ref-meta">{{ ref.authors }}</span>
            <span class="b-ref-title">{{ ref.title }}</span>
            <span v-if="ref.source || ref.year || ref.url" class="b-ref-meta">
              <span v-if="ref.source || ref.year">{{ [ref.source, ref.year].filter(Boolean).join(', ') }}</span>
              <span v-if="(ref.source || ref.year) && ref.url" class="b-ref-sep">·</span>
              <a v-if="ref.url" class="b-ref-url" :href="ref.url" target="_blank">{{ shortUrl(ref.url) }}</a>
            </span>
          </template>
        </div>
      </li>
    </ol>
    <div v-if="overflowing" class="b-ref-overflow">
      Too many references for one slide: move some to another slide with <code>layout: references</code>.
    </div>
    <SlideFooter />
  </div>
</template>

<style>
.burgundy.b-references ol.b-ref-list { list-style: none; margin: 4px 0 0; padding: 0; column-gap: 40px; }
.burgundy.b-references li.b-ref {
  break-inside: avoid;
  display: flex; gap: 14px;
  margin: 0; padding: 10px 0; border-top: 1px solid var(--b-hair);
}
.b-references .b-ref-num { flex: none; min-width: 28px; font-family: var(--b-serif); font-size: 16px; line-height: 1.3; color: var(--b-accent); }
.b-references .b-ref-body { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.b-references .b-ref-title { font-size: 14px; font-weight: 600; line-height: 1.35; color: var(--b-fg); }
.b-references .b-ref-meta { font-size: 12px; line-height: 1.4; color: var(--b-soft); }
.b-references .b-ref-sep { margin: 0 6px; color: var(--b-accent); }
.burgundy.b-references a.b-ref-url { font-family: var(--b-mono); font-size: 11px; border-bottom: none; overflow-wrap: anywhere; }
.b-references .b-ref-overflow {
  position: absolute; left: 0; right: 0; bottom: 0; z-index: 10;
  padding: 8px 64px; background: #c0392b; color: #fff; font-size: 12px; font-weight: 600;
}
.burgundy.b-references .b-ref-overflow code { font-family: var(--b-mono); background: rgba(255, 255, 255, 0.2); color: #fff; padding: 1px 6px; border-radius: 3px; }
</style>
