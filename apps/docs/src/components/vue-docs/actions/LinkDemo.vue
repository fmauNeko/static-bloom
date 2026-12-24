<script setup lang="ts">
import { SbLink, SbProvider } from '@static-bloom/vue'
</script>

<template>
  <SbProvider>
    <div class="flex flex-wrap gap-4">
      <SbLink href="/vue/">Vue setup</SbLink>
      <SbLink href="/foundations/accessibility/" variant="muted">Accessibility guide</SbLink>
      <SbLink disabled>Archived route</SbLink>
    </div>
  </SbProvider>
</template>
