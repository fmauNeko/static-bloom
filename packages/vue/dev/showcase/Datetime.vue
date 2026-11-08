<script setup lang="ts">
import { shallowRef } from 'vue'
import { CalendarDate, Time, type DateValue } from '@internationalized/date'
import type { DateRange, TimeValue } from 'reka-ui'
import {
  SbCalendar,
  SbRangeCalendar,
  SbDateField,
  SbDateRangeField,
  SbTimeField,
  SbTimeRangeField,
  SbDatePicker,
  SbDateRangePicker,
  SbMonthPicker,
  SbMonthRangePicker,
  SbYearPicker,
  SbYearRangePicker,
} from '../../src/components/datetime'

const reference = new CalendarDate(2077, 11, 15)
const birthDate = shallowRef<DateValue | undefined>(new CalendarDate(2051, 6, 12))
const eventDate = shallowRef<DateValue | undefined>(reference)
const eventRange = shallowRef<DateRange>({ start: reference, end: reference.add({ days: 4 }) })
const curfew = shallowRef<{ start: TimeValue | undefined; end: TimeValue | undefined }>({
  start: new Time(22),
  end: new Time(23, 59),
})
const sizes = ['sm', 'md', 'lg'] as const
const unavailable = (date: DateValue) => date.day === 20 || date.day === 21
</script>

<template>
  <div class="space-y-10">
    <h2>Date and time</h2>
    <section id="date-picker" class="space-y-4">
      <h3 class="font-display text-2xl font-semibold">Character birth date</h3>
      <div class="flex flex-wrap items-end gap-6">
        <div class="space-y-2">
          <p class="text-sm font-medium">Birth date</p>
          <SbDatePicker
            v-model="birthDate"
            label="Character birth date"
            trigger-label="Choose birth date"
            close-on-select
          />
        </div>
        <div class="space-y-2">
          <p class="text-sm font-medium">Event scheduling</p>
          <SbDatePicker
            v-model="eventDate"
            label="Event date"
            trigger-label="Choose event date"
            :min-value="reference"
            :is-date-unavailable="unavailable"
            close-on-select
          />
        </div>
        <div class="space-y-2">
          <p class="text-sm font-medium">Locked record</p>
          <SbDatePicker :default-value="reference" label="Locked date" disabled />
        </div>
      </div>
      <div class="flex flex-wrap items-start gap-6">
        <div v-for="size in sizes" :key="size" class="space-y-2">
          <p class="text-sm text-fg-muted">{{ size }}</p>
          <SbDatePicker
            :size="size"
            :label="`${size} date picker`"
            :default-placeholder="reference"
          />
        </div>
        <div class="space-y-2">
          <p class="text-sm text-danger">Date requires review</p>
          <SbDatePicker label="Invalid date" :default-value="reference" invalid />
        </div>
      </div>
    </section>
    <section id="date-range-picker" class="space-y-4">
      <h3 class="font-display text-2xl font-semibold">Event window</h3>
      <SbDateRangePicker
        v-model="eventRange"
        label="Event window"
        trigger-label="Choose event window"
        :number-of-months="2"
        close-on-select
      />
      <div class="flex flex-wrap items-center gap-6">
        <SbDateRangePicker
          v-for="size in sizes"
          :key="size"
          :size="size"
          :label="`${size} date range picker`"
          :default-placeholder="reference"
        />
        <SbDateRangePicker label="Locked event window" :default-value="eventRange" disabled />
        <SbDateRangePicker label="Invalid event window" :default-value="eventRange" invalid />
      </div>
    </section>
    <div class="flex flex-wrap gap-10">
      <section id="calendar" class="space-y-4">
        <h3 class="font-display text-2xl font-semibold">Calendar</h3>
        <SbCalendar
          :default-value="reference"
          :is-date-unavailable="unavailable"
          :min-value="reference.set({ day: 3 })"
          calendar-label="Available event dates"
        />
      </section>
      <section id="range-calendar" class="space-y-4">
        <h3 class="font-display text-2xl font-semibold">Range calendar</h3>
        <SbRangeCalendar :default-value="eventRange" calendar-label="Event duration" />
      </section>
      <section id="calendar-today" class="space-y-4">
        <h3 class="font-display text-2xl font-semibold">Current month</h3>
        <SbCalendar calendar-label="Current month" />
      </section>
      <section id="calendar-disabled" class="space-y-4">
        <h3 class="font-display text-2xl font-semibold">Locked calendar</h3>
        <SbCalendar :default-placeholder="reference" disabled calendar-label="Locked calendar" />
      </section>
    </div>
    <section id="calendar-multiple-months" class="space-y-4">
      <h3 class="font-display text-2xl font-semibold">Two-month schedule</h3>
      <SbCalendar
        :default-placeholder="reference"
        :number-of-months="2"
        calendar-label="Two-month event schedule"
      />
      <SbRangeCalendar
        :default-placeholder="reference"
        disabled
        calendar-label="Locked event duration"
      />
    </section>
    <section id="date-field" class="space-y-4">
      <h3 class="font-display text-2xl font-semibold">Date field</h3>
      <div class="flex flex-wrap items-center gap-4">
        <SbDateField
          v-for="size in sizes"
          :key="size"
          :size="size"
          :default-value="reference"
          :aria-label="`${size} birth date`"
        />
        <SbDateField :default-placeholder="reference" aria-label="Empty birth date" />
        <SbDateField :default-value="reference" aria-label="Invalid birth date" invalid />
        <SbDateField :default-value="reference" aria-label="Locked birth date" disabled />
        <SbDateField :default-value="reference" aria-label="Read-only birth date" readonly />
      </div>
    </section>
    <section id="date-range-field" class="space-y-4">
      <h3 class="font-display text-2xl font-semibold">Date range field</h3>
      <div class="flex flex-wrap items-center gap-4">
        <SbDateRangeField
          v-for="size in sizes"
          :key="size"
          :size="size"
          :default-value="eventRange"
          :aria-label="`${size} event dates`"
        />
        <SbDateRangeField :default-placeholder="reference" aria-label="Empty event dates" />
        <SbDateRangeField :default-value="eventRange" aria-label="Invalid event dates" invalid />
        <SbDateRangeField :default-value="eventRange" aria-label="Locked event dates" disabled />
      </div>
    </section>
    <section id="time-field" class="space-y-4">
      <h3 class="font-display text-2xl font-semibold">Event start time</h3>
      <div class="flex flex-wrap items-center gap-4">
        <SbTimeField
          v-for="size in sizes"
          :key="size"
          :size="size"
          :default-value="new Time(18, 30)"
          :hour-cycle="24"
          :aria-label="`${size} event start time`"
        />
        <SbTimeField :default-placeholder="new Time(18)" aria-label="Empty start time" />
        <SbTimeField
          :default-value="new Time(18, 30, 45)"
          granularity="second"
          aria-label="Precise start time"
        />
        <SbTimeField :default-value="new Time(18)" aria-label="Invalid start time" invalid />
        <SbTimeField :default-value="new Time(18)" aria-label="Locked start time" disabled />
      </div>
    </section>
    <section id="time-range-field" class="space-y-4">
      <h3 class="font-display text-2xl font-semibold">District curfew</h3>
      <div class="flex flex-wrap items-center gap-4">
        <SbTimeRangeField
          v-for="size in sizes"
          :key="size"
          v-model="curfew"
          :size="size"
          :hour-cycle="24"
          :aria-label="`${size} curfew time range`"
        />
        <SbTimeRangeField :default-placeholder="new Time(22)" aria-label="Empty curfew" />
        <SbTimeRangeField :default-value="curfew" aria-label="Invalid curfew" invalid />
        <SbTimeRangeField :default-value="curfew" aria-label="Locked curfew" disabled />
      </div>
    </section>
    <div class="flex flex-wrap gap-10">
      <section id="month-picker" class="space-y-4">
        <h3 class="font-display text-2xl font-semibold">Patrol month</h3>
        <SbMonthPicker :default-value="reference" calendar-label="Patrol month" /><SbMonthPicker
          :default-placeholder="reference"
          disabled
          calendar-label="Locked patrol month"
        />
      </section>
      <section id="month-range-picker" class="space-y-4">
        <h3 class="font-display text-2xl font-semibold">Contract months</h3>
        <SbMonthRangePicker
          :default-value="{ start: reference.set({ month: 3 }), end: reference.set({ month: 7 }) }"
          calendar-label="Contract months"
        /><SbMonthRangePicker
          :default-placeholder="reference"
          disabled
          calendar-label="Locked contract months"
        />
      </section>
      <section id="year-picker" class="space-y-4">
        <h3 class="font-display text-2xl font-semibold">Archive year</h3>
        <SbYearPicker :default-value="reference" calendar-label="Archive year" /><SbYearPicker
          :default-placeholder="reference"
          disabled
          calendar-label="Locked archive year"
        />
      </section>
      <section id="year-range-picker" class="space-y-4">
        <h3 class="font-display text-2xl font-semibold">Service years</h3>
        <SbYearRangePicker
          :default-value="{
            start: reference.set({ year: 2073 }),
            end: reference.set({ year: 2077 }),
          }"
          calendar-label="Service years"
        /><SbYearRangePicker
          :default-placeholder="reference"
          disabled
          calendar-label="Locked service years"
        />
      </section>
    </div>
  </div>
</template>
