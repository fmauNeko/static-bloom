<script setup lang="ts">
import { useId } from 'vue'
import { SbInput, SbInputGroup, SbInputGroupAddon, SbLabel, SbProvider } from '@static-bloom/vue'
const id = useId()
</script>

<template>
  <SbProvider>
    <div class="w-full max-w-sm space-y-2">
      <SbLabel :for="id">Contract budget</SbLabel>
      <SbInputGroup>
        <SbInputGroupAddon>Credits</SbInputGroupAddon>
        <SbInput :id="id" default-value="1250" inputmode="decimal" />
        <SbInputGroupAddon>.00</SbInputGroupAddon>
      </SbInputGroup>
    </div>
  </SbProvider>
</template>
