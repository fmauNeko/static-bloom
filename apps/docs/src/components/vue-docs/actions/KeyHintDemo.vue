<script setup lang="ts">
import { SbKbd, SbKeyHint, SbProvider } from '@static-bloom/vue'
</script>

<template>
  <SbProvider>
    <div class="flex flex-wrap items-center gap-4">
      <span class="text-sm text-fg-muted">Confirm with <SbKbd>Enter</SbKbd></span>
      <SbKeyHint :keys="['Ctrl', 'K']" label="Search" />
    </div>
  </SbProvider>
</template>
