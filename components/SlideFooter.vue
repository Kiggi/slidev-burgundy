<!--
  Footer row used by the Burgundy layouts.
  Left: `footer` from the slide's frontmatter, else `themeConfig.footer`.
  Right: `footerRight` from the frontmatter, else the page number.
  Set `footer: false` on a slide to hide it.
-->
<script setup lang="ts">
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $slidev, $frontmatter, $page } = useSlideContext()

const hidden = computed(() => $frontmatter.footer === false)
const left = computed(() => {
  const own = $frontmatter.footer
  if (typeof own === 'string')
    return own
  return ($slidev.themeConfigs as Record<string, any>)?.footer ?? ''
})
const right = computed(() => {
  const own = $frontmatter.footerRight
  if (own != null)
    return String(own)
  return String($page.value).padStart(2, '0')
})
</script>

<template>
  <div v-if="!hidden" class="b-foot">
    <span>{{ left }}</span>
    <span>{{ right }}</span>
  </div>
</template>
