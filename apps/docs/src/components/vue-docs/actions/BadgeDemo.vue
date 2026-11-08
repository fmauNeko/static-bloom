<script setup lang="ts">
import { SbBadge, SbProvider } from '@static-bloom/vue'
</script>

<template>
  <SbProvider>
    <div class="flex flex-wrap gap-3">
      <SbBadge intent="success" dot>Available</SbBadge>
      <SbBadge intent="warning" variant="outline">Awaiting crew</SbBadge>
      <SbBadge accent="orchid">Courier</SbBadge>
    </div>
  </SbProvider>
</template>
