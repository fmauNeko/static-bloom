<script setup lang="ts">
import { SbProvider, SbTimeField } from '@static-bloom/vue'
</script>

<template>
  <SbProvider locale="en-US">
    <SbTimeField :hour-cycle="24" aria-label="Dispatch time" />
  </SbProvider>
</template>
