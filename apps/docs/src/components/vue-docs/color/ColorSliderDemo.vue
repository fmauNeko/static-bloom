<script setup lang="ts">
import { ref } from 'vue'
import {
  SbColorSlider,
  SbColorSwatch,
  SbProvider,
  type SbColorSliderProps,
} from '@static-bloom/vue'

const dye = ref<SbColorSliderProps['modelValue']>('#b580ffcc')
const channels = [
  { channel: 'hue', label: 'Hue' },
  { channel: 'saturation', label: 'Saturation' },
  { channel: 'lightness', label: 'Lightness' },
  { channel: 'alpha', label: 'Opacity' },
] as const
</script>

<template>
  <SbProvider>
    <div class="grid w-full max-w-sm gap-2">
      <div class="flex items-center gap-3 text-sm text-fg-muted">
        <SbColorSwatch :color="dye" size="lg" label="Jacket dye" />
        Jacket dye
      </div>
      <div v-for="item in channels" :key="item.channel" class="grid gap-1 text-xs text-fg-muted">
        <span>{{ item.label }}</span>
        <SbColorSlider v-model="dye" :channel="item.channel" :label="item.label" />
      </div>
    </div>
  </SbProvider>
</template>
