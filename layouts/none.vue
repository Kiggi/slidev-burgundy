<!-- none: no layout styling at all, only the page background. -->
<template>
  <div class="slidev-layout b-none">
    <slot />
  </div>
</template>

<style>
.slidev-layout.b-none { padding: 0; background: var(--b-smoke); }
</style>
