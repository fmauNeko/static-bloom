<script setup lang="ts">
import { ref } from 'vue'
import { SbColorPicker, SbProvider } from '@static-bloom/vue'

const paint = ref('#59a7ff')
const presets = [
  { value: '#fd65b2', label: 'Plasma pink' },
  { value: '#b580ff', label: 'Ultraviolet' },
  { value: '#66e6ba', label: 'Coolant green' },
  { value: '#ffa73e', label: 'Sodium orange' },
  { value: '#59a7ff', label: 'Ion blue' },
]
</script>

<template>
  <SbProvider>
    <div class="flex flex-wrap items-center gap-4">
      <SbColorPicker v-model="paint" label="Vehicle paint" :presets="presets" />
      <output class="font-mono text-sm text-fg-muted">{{ paint }}</output>
    </div>
  </SbProvider>
</template>
