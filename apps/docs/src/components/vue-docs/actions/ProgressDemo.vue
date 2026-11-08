<script setup lang="ts">
import { SbProgress, SbProvider } from '@static-bloom/vue'
</script>

<template>
  <SbProvider>
    <div class="w-full max-w-sm space-y-4">
      <SbProgress :model-value="64" label="Download progress" />
      <SbProgress :model-value="null" label="Connecting to dispatch" />
    </div>
  </SbProvider>
</template>
