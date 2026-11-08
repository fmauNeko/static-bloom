<script setup lang="ts">
import { SbProvider, SbRangeCalendar } from '@static-bloom/vue'
</script>

<template>
  <SbProvider locale="en-US">
    <SbRangeCalendar calendar-label="Contract date window" />
  </SbProvider>
</template>
