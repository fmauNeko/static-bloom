<script setup lang="ts">
import { SbLink, SbProvider } from '@static-bloom/vue'
</script>

<template>
  <SbProvider>
    <div class="flex flex-wrap gap-4">
      <SbLink href="/vue/">Vue setup</SbLink>
      <SbLink href="/open77/in-game/" variant="muted">In-game guide</SbLink>
      <SbLink disabled>Archived route</SbLink>
    </div>
  </SbProvider>
</template>
