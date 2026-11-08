<script setup lang="ts">
import { computed, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  DateRangePickerRoot,
  useForwardPropsEmits,
  type DateRangePickerRootProps,
  type DateRangePickerRootEmits,
} from 'reka-ui'
import { CalendarDays, ChevronLeft, ChevronRight } from '@lucide/vue'
import { dateRangePicker } from '../../../theme/date-range-picker'
import type { DatePickerVariants } from '../../../theme/date-picker'
import { rangeCalendar } from '../../../theme/range-calendar'
import { cn } from '../../../utils'
import {
  SbDateRangePickerAnchor,
  SbDateRangePickerField,
  SbDateRangePickerInput,
  SbDateRangePickerTrigger,
  SbDateRangePickerContent,
  SbDateRangePickerCalendar,
  SbDateRangePickerHeader,
  SbDateRangePickerHeading,
  SbDateRangePickerPrev,
  SbDateRangePickerNext,
  SbDateRangePickerGrid,
  SbDateRangePickerGridHead,
  SbDateRangePickerGridBody,
  SbDateRangePickerGridRow,
  SbDateRangePickerHeadCell,
  SbDateRangePickerCell,
  SbDateRangePickerCellTrigger,
} from './parts'
export interface SbDateRangePickerProps extends DateRangePickerRootProps {
  class?: HTMLAttributes['class']
  size?: DatePickerVariants['size']
  invalid?: boolean
  label?: string
  triggerLabel?: string
}
defineOptions({ inheritAttrs: false })
const props = withDefaults(defineProps<SbDateRangePickerProps>(), {
  label: 'Date range',
  triggerLabel: 'Open calendar',
})
const emits = defineEmits<DateRangePickerRootEmits>()
const forwarded = useForwardPropsEmits(
  reactiveOmit(props, 'class', 'size', 'invalid', 'label', 'triggerLabel'),
  emits,
)
const ui = computed(() => dateRangePicker({ size: props.size, invalid: props.invalid }))
const cal = rangeCalendar()
</script>
<template>
  <DateRangePickerRoot v-slot="scope" v-bind="forwarded">
    <slot v-bind="scope">
      <SbDateRangePickerAnchor as-child>
        <SbDateRangePickerField
          v-slot="field"
          v-bind="$attrs"
          :aria-label="props.label"
          :aria-invalid="props.invalid || undefined"
          :class="ui.root({ class: cn(props.class) })"
        >
          <SbDateRangePickerInput
            v-for="(segment, i) in field.segments.start"
            :key="`start-${i}`"
            :part="segment.part"
            type="start"
            >{{ segment.value }}</SbDateRangePickerInput
          >
          <span :class="ui.separator()" aria-hidden="true">–</span>
          <SbDateRangePickerInput
            v-for="(segment, i) in field.segments.end"
            :key="`end-${i}`"
            :part="segment.part"
            type="end"
            >{{ segment.value }}</SbDateRangePickerInput
          >
          <SbDateRangePickerTrigger :aria-label="props.triggerLabel"
            ><CalendarDays class="size-4" aria-hidden="true"
          /></SbDateRangePickerTrigger>
        </SbDateRangePickerField>
      </SbDateRangePickerAnchor>
      <SbDateRangePickerContent :aria-label="props.label">
        <SbDateRangePickerCalendar v-slot="{ grid, weekDays }" disable-days-outside-current-view>
          <SbDateRangePickerHeader
            ><SbDateRangePickerPrev
              ><ChevronLeft class="size-4" aria-hidden="true" /></SbDateRangePickerPrev
            ><SbDateRangePickerHeading /><SbDateRangePickerNext
              ><ChevronRight class="size-4" aria-hidden="true" /></SbDateRangePickerNext
          ></SbDateRangePickerHeader>
          <div :class="cal.months()">
            <SbDateRangePickerGrid v-for="month in grid" :key="month.value.toString()">
              <SbDateRangePickerGridHead
                ><SbDateRangePickerGridRow
                  ><SbDateRangePickerHeadCell v-for="(day, i) in weekDays" :key="i">{{
                    day
                  }}</SbDateRangePickerHeadCell></SbDateRangePickerGridRow
                ></SbDateRangePickerGridHead
              >
              <SbDateRangePickerGridBody
                ><SbDateRangePickerGridRow v-for="(week, i) in month.rows" :key="i"
                  ><SbDateRangePickerCell v-for="day in week" :key="day.toString()" :date="day"
                    ><SbDateRangePickerCellTrigger
                      :day="day"
                      :month="month.value" /></SbDateRangePickerCell></SbDateRangePickerGridRow
              ></SbDateRangePickerGridBody>
            </SbDateRangePickerGrid>
          </div>
        </SbDateRangePickerCalendar>
      </SbDateRangePickerContent>
    </slot>
  </DateRangePickerRoot>
</template>
