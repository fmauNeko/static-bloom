<script setup lang="ts">
import { ref } from 'vue'
import { SbColorSwatchPicker, SbColorSwatchPickerItem, SbProvider } from '@static-bloom/vue'

const crewColor = ref('#66e6ba')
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
    <div class="grid w-full max-w-xs gap-3">
      <SbColorSwatchPicker v-model="crewColor" aria-label="Crew color">
        <SbColorSwatchPickerItem
          v-for="preset in presets"
          :key="preset.value"
          :value="preset.value"
          :label="preset.label"
        />
      </SbColorSwatchPicker>
      <output class="font-mono text-sm text-fg-muted">{{ crewColor }}</output>
    </div>
  </SbProvider>
</template>
