<script setup lang="ts">
import { SbProvider, SbTimeRangeField } from '@static-bloom/vue'
</script>

<template>
  <SbProvider locale="en-US">
    <SbTimeRangeField :hour-cycle="24" aria-label="Patrol start and end times" />
  </SbProvider>
</template>
