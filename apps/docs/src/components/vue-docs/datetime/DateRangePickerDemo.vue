<script setup lang="ts">
import { SbDateRangePicker, SbProvider } from '@static-bloom/vue'
</script>

<template>
  <SbProvider locale="en-US">
    <SbDateRangePicker
      label="Contract window"
      trigger-label="Choose contract window"
      close-on-select
    />
  </SbProvider>
</template>
