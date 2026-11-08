<script setup lang="ts">
import { ref } from 'vue'
import {
  SbDateField,
  SbDateRangeField,
  SbLabel,
  SbProvider,
  SbTimeField,
  SbTimeRangeField,
} from '@static-bloom/vue'
import type { SbDateFieldProps, SbTimeFieldProps } from '@static-bloom/vue'

const birthDate = ref<SbDateFieldProps['modelValue']>()
const startTime = ref<SbTimeFieldProps['modelValue']>()
</script>

<template>
  <SbProvider>
    <div class="grid w-full max-w-lg gap-5">
      <div class="grid gap-2">
        <SbLabel as="span">Birth date</SbLabel>
        <SbDateField v-model="birthDate" aria-label="Birth date" />
        <p class="m-0 text-xs text-fg-muted">Value: {{ birthDate?.toString() ?? 'incomplete' }}</p>
      </div>
      <div class="grid gap-2">
        <SbLabel as="span">Event dates</SbLabel>
        <SbDateRangeField aria-label="Event dates" size="sm" />
      </div>
      <div class="grid gap-2">
        <SbLabel as="span">Start time</SbLabel>
        <SbTimeField v-model="startTime" aria-label="Start time" :hour-cycle="24" />
        <p class="m-0 text-xs text-fg-muted">Value: {{ startTime?.toString() ?? 'incomplete' }}</p>
      </div>
      <div class="grid gap-2">
        <SbLabel as="span">District curfew</SbLabel>
        <SbTimeRangeField aria-label="District curfew" :hour-cycle="24" size="lg" />
      </div>
    </div>
  </SbProvider>
</template>
