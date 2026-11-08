<script setup lang="ts">
import { useId } from 'vue'
import { SbLabel, SbProvider, SbTextarea } from '@static-bloom/vue'
const id = useId()
</script>

<template>
  <SbProvider>
    <div class="w-full max-w-sm space-y-2">
      <SbLabel :for="id">Delivery instructions</SbLabel>
      <SbTextarea :id="id" auto-resize placeholder="Where should the courier leave the parcel?" />
    </div>
  </SbProvider>
</template>
