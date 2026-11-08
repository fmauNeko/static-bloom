<script setup lang="ts">
import { ref, useId } from 'vue'
import { SbInput, SbLabel, SbProvider } from '@static-bloom/vue'
const id = useId()
const alias = ref<string | number>('Courier')
</script>

<template>
  <SbProvider>
    <div class="w-full max-w-sm space-y-2">
      <SbLabel :for="id">Call sign</SbLabel>
      <SbInput :id="id" v-model="alias" autocomplete="nickname" />
      <p class="text-sm text-fg-muted">Radio name: {{ alias }}</p>
    </div>
  </SbProvider>
</template>
