<script setup lang="ts">
import { SbAspectRatio, SbProvider } from '@static-bloom/vue'
</script>

<template>
  <SbProvider>
    <div class="w-full max-w-sm">
      <SbAspectRatio :ratio="16 / 9">
        <div class="grid size-full place-items-center bg-panel text-sm text-fg-muted">
          Route preview · 16:9
        </div>
      </SbAspectRatio>
    </div>
  </SbProvider>
</template>
