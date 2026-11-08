<script setup lang="ts">
import { SbCalendar, SbProvider } from '@static-bloom/vue'
</script>

<template>
  <SbProvider locale="en-US">
    <SbCalendar calendar-label="Available dispatch dates" />
  </SbProvider>
</template>
