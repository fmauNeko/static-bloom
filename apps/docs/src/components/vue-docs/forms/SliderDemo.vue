<script setup lang="ts">
import { ref } from 'vue'
import { SbProvider, SbSlider } from '@static-bloom/vue'
const volume = ref<number[] | null>([60])
</script>

<template>
  <SbProvider>
    <div class="w-full max-w-sm space-y-3">
      <p class="text-sm text-fg-muted">Radio volume: {{ volume?.[0] }}</p>
      <SbSlider v-model="volume" :thumb-labels="['Radio volume']" />
    </div>
  </SbProvider>
</template>
