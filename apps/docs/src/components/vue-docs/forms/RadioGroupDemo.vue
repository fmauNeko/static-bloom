<script setup lang="ts">
import { SbProvider, SbRadioGroup, SbRadioGroupItem } from '@static-bloom/vue'
</script>

<template>
  <SbProvider>
    <SbRadioGroup default-value="courier" aria-label="Contract type">
      <SbRadioGroupItem value="courier">Courier</SbRadioGroupItem>
      <SbRadioGroupItem value="recovery">Recovery</SbRadioGroupItem>
      <SbRadioGroupItem value="restricted" disabled>Restricted</SbRadioGroupItem>
    </SbRadioGroup>
  </SbProvider>
</template>
