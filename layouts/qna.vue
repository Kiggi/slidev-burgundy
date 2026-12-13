<!--
  qna: questions and how to reach you. Same band as the cover.
  Frontmatter: `contact`, a list of lines (for example name and email, then website). Tone: dark.
-->
<script setup lang="ts">
defineProps({
  tone: { type: String, default: 'dark' },
  contact: { type: Array as () => string[], default: () => [] },
})
</script>

<template>
  <div class="slidev-layout burgundy b-cover b-qna" :class="`tone-${tone}`">
    <div class="b-band" />
    <div class="b-cover-body">
      <slot><h1>Questions &amp; discussion</h1></slot>
      <div v-if="contact.length" class="b-contact">
        <p v-for="(c, i) in contact" :key="i" :class="{ lead: i === 0 }">{{ c }}</p>
      </div>
    </div>
    <SlideFooter />
  </div>
</template>

<style>
.b-qna .b-band {
  position: absolute; top: 0; right: 0; width: 224px; height: 100%;
  background-color: var(--b-wine); border-left: 5px solid var(--b-taupe);
}
.b-qna .b-cover-body { margin-top: auto; width: 600px; position: relative; }
.b-qna h1 { font-size: 68px; line-height: 1.0; margin-bottom: 0; }
.b-qna h1::after { content: ""; display: block; width: 60px; height: 2px; background: var(--b-taupe); margin: 24px 0 20px; }
.b-qna .b-contact p { margin: 0 0 4px; }
.b-qna .b-contact .lead { font-size: 18px; }
</style>
