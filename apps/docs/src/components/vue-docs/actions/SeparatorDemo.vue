<script setup lang="ts">
import { SbProvider, SbSeparator } from '@static-bloom/vue'
</script>

<template>
  <SbProvider>
    <div class="w-full text-sm text-fg-muted">
      Dispatch channel
      <SbSeparator label="Crew channel" />
      Private crew messages
    </div>
  </SbProvider>
</template>
