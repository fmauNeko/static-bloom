<script setup lang="ts">
import { SbKbd, SbKeyHint, SbProvider } from '@static-bloom/vue'
</script>

<template>
  <SbProvider>
    <div class="flex flex-wrap items-center gap-x-6 gap-y-3">
      <span class="inline-flex items-center gap-2">
        <SbKbd size="sm">Esc</SbKbd>
        <SbKbd>Enter</SbKbd>
        <SbKbd size="lg">Tab</SbKbd>
        <SbKbd highlight>F</SbKbd>
      </span>
      <SbKeyHint :keys="['Ctrl', 'K']" label="Search" />
      <SbKeyHint :keys="['Shift', 'Alt', 'R']" label="Reload" highlight />
      <SbKeyHint :keys="['Enter']" label="Confirm" disabled />
    </div>
  </SbProvider>
</template>
