<script setup lang="ts">
import { ref } from 'vue'
import {
  SbMonthPicker,
  SbMonthRangePicker,
  SbProvider,
  SbYearPicker,
  SbYearRangePicker,
} from '@static-bloom/vue'
import type { SbMonthPickerProps, SbYearPickerProps } from '@static-bloom/vue'

const month = ref<SbMonthPickerProps['modelValue']>()
const year = ref<SbYearPickerProps['modelValue']>()
</script>

<template>
  <SbProvider>
    <div class="flex flex-wrap items-start gap-8">
      <div class="grid gap-2">
        <SbMonthPicker v-model="month" calendar-label="Patrol month" />
        <p class="m-0 text-xs text-fg-muted">Month: {{ month?.toString() ?? 'none' }}</p>
      </div>
      <SbMonthRangePicker calendar-label="Contract months" />
      <div class="grid gap-2">
        <SbYearPicker v-model="year" calendar-label="Archive year" />
        <p class="m-0 text-xs text-fg-muted">Year: {{ year?.toString() ?? 'none' }}</p>
      </div>
      <SbYearRangePicker calendar-label="Service years" />
    </div>
  </SbProvider>
</template>
