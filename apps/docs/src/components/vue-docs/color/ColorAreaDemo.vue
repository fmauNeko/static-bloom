<script setup lang="ts">
import { ref } from 'vue'
import { SbColorArea, SbColorSwatch, SbProvider, type SbColorAreaProps } from '@static-bloom/vue'

const glow = ref<SbColorAreaProps['modelValue']>('#fd65b2')
</script>

<template>
  <SbProvider>
    <div class="grid w-full max-w-sm gap-3">
      <SbColorArea
        v-model="glow"
        color-space="hsb"
        x-channel="saturation"
        y-channel="brightness"
        aria-label="Neon sign saturation and brightness"
      />
      <div class="flex items-center gap-3 text-sm text-fg-muted">
        <SbColorSwatch :color="glow" label="Neon sign color" />
        Neon sign
      </div>
    </div>
  </SbProvider>
</template>
