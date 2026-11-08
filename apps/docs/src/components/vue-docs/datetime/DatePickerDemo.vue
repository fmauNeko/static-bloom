<script setup lang="ts">
import { SbDatePicker, SbProvider } from '@static-bloom/vue'
</script>

<template>
  <SbProvider locale="en-US">
    <SbDatePicker label="Dispatch date" trigger-label="Choose dispatch date" close-on-select />
  </SbProvider>
</template>
