<script setup lang="ts">
import { ref } from 'vue'
import { SbProvider, SbSwitch } from '@static-bloom/vue'
const enabled = ref(true)
</script>

<template>
  <SbProvider>
    <label class="inline-flex min-h-10 items-center gap-3 text-sm">
      <SbSwitch v-model="enabled" aria-label="Dispatch audio" />Dispatch audio
      {{ enabled ? 'on' : 'off' }}
    </label>
  </SbProvider>
</template>
