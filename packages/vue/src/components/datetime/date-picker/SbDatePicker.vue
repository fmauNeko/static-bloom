<script setup lang="ts">
import { computed, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  DatePickerRoot,
  useForwardPropsEmits,
  type DatePickerRootProps,
  type DatePickerRootEmits,
} from 'reka-ui'
import { CalendarDays, ChevronLeft, ChevronRight } from '@lucide/vue'
import { datePicker, type DatePickerVariants } from '../../../theme/date-picker'
import { calendar } from '../../../theme/calendar'
import { cn } from '../../../utils'
import {
  SbDatePickerAnchor,
  SbDatePickerField,
  SbDatePickerInput,
  SbDatePickerTrigger,
  SbDatePickerContent,
  SbDatePickerCalendar,
  SbDatePickerHeader,
  SbDatePickerHeading,
  SbDatePickerPrev,
  SbDatePickerNext,
  SbDatePickerGrid,
  SbDatePickerGridHead,
  SbDatePickerGridBody,
  SbDatePickerGridRow,
  SbDatePickerHeadCell,
  SbDatePickerCell,
  SbDatePickerCellTrigger,
} from './parts'
export interface SbDatePickerProps extends DatePickerRootProps {
  class?: HTMLAttributes['class']
  size?: DatePickerVariants['size']
  invalid?: boolean
  label?: string
  triggerLabel?: string
}
defineOptions({ inheritAttrs: false })
const props = withDefaults(defineProps<SbDatePickerProps>(), {
  label: 'Date',
  triggerLabel: 'Open calendar',
})
const emits = defineEmits<DatePickerRootEmits>()
const forwarded = useForwardPropsEmits(
  reactiveOmit(props, 'class', 'size', 'invalid', 'label', 'triggerLabel'),
  emits,
)
const ui = computed(() => datePicker({ size: props.size, invalid: props.invalid }))
const cal = calendar()
</script>
<template>
  <DatePickerRoot v-slot="scope" v-bind="forwarded">
    <slot v-bind="scope">
      <SbDatePickerAnchor as-child>
        <SbDatePickerField
          v-slot="field"
          v-bind="$attrs"
          :aria-label="props.label"
          :aria-invalid="props.invalid || undefined"
          :class="ui.root({ class: cn(props.class) })"
        >
          <SbDatePickerInput v-for="(segment, i) in field.segments" :key="i" :part="segment.part">{{
            segment.value
          }}</SbDatePickerInput>
          <SbDatePickerTrigger :aria-label="props.triggerLabel"
            ><CalendarDays class="size-4" aria-hidden="true"
          /></SbDatePickerTrigger>
        </SbDatePickerField>
      </SbDatePickerAnchor>
      <SbDatePickerContent :aria-label="props.label">
        <SbDatePickerCalendar v-slot="{ grid, weekDays }" disable-days-outside-current-view>
          <SbDatePickerHeader
            ><SbDatePickerPrev><ChevronLeft class="size-4" aria-hidden="true" /></SbDatePickerPrev
            ><SbDatePickerHeading /><SbDatePickerNext
              ><ChevronRight class="size-4" aria-hidden="true" /></SbDatePickerNext
          ></SbDatePickerHeader>
          <div :class="cal.months()">
            <SbDatePickerGrid v-for="month in grid" :key="month.value.toString()">
              <SbDatePickerGridHead
                ><SbDatePickerGridRow
                  ><SbDatePickerHeadCell v-for="(day, i) in weekDays" :key="i">{{
                    day
                  }}</SbDatePickerHeadCell></SbDatePickerGridRow
                ></SbDatePickerGridHead
              >
              <SbDatePickerGridBody
                ><SbDatePickerGridRow v-for="(week, i) in month.rows" :key="i"
                  ><SbDatePickerCell v-for="day in week" :key="day.toString()" :date="day"
                    ><SbDatePickerCellTrigger
                      :day="day"
                      :month="month.value" /></SbDatePickerCell></SbDatePickerGridRow
              ></SbDatePickerGridBody>
            </SbDatePickerGrid>
          </div>
        </SbDatePickerCalendar>
      </SbDatePickerContent>
    </slot>
  </DatePickerRoot>
</template>
