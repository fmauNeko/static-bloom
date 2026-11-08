<script setup lang="ts">
import { ref } from 'vue'
import { SbDatePicker, SbDateRangePicker, SbLabel, SbProvider } from '@static-bloom/vue'
import type { SbDatePickerProps } from '@static-bloom/vue'

const eventDate = ref<SbDatePickerProps['modelValue']>()
</script>

<template>
  <SbProvider>
    <div class="flex flex-wrap items-start gap-8">
      <div class="grid gap-2">
        <SbLabel as="span">Event date</SbLabel>
        <SbDatePicker
          v-model="eventDate"
          label="Event date"
          trigger-label="Choose event date"
          close-on-select
        />
        <p class="m-0 text-xs text-fg-muted">Value: {{ eventDate?.toString() ?? 'none' }}</p>
      </div>
      <div class="grid gap-2">
        <SbLabel as="span">Event window</SbLabel>
        <SbDateRangePicker
          label="Event window"
          trigger-label="Choose event window"
          :number-of-months="2"
        />
      </div>
    </div>
  </SbProvider>
</template>
