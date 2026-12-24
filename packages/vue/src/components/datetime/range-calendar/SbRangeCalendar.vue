<script setup lang="ts">
import { type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  RangeCalendarRoot,
  useForwardPropsEmits,
  type RangeCalendarRootProps,
  type RangeCalendarRootEmits,
} from 'reka-ui'
import { ChevronLeft, ChevronRight } from '@lucide/vue'
import { rangeCalendar } from '../../../theme/range-calendar'
import { cn } from '../../../utils'
import {
  SbRangeCalendarHeader,
  SbRangeCalendarHeading,
  SbRangeCalendarPrev,
  SbRangeCalendarNext,
  SbRangeCalendarGrid,
  SbRangeCalendarGridHead,
  SbRangeCalendarGridBody,
  SbRangeCalendarGridRow,
  SbRangeCalendarHeadCell,
  SbRangeCalendarCell,
  SbRangeCalendarCellTrigger,
} from './parts'

export interface SbRangeCalendarProps extends RangeCalendarRootProps {
  class?: HTMLAttributes['class']
}
const props = withDefaults(defineProps<SbRangeCalendarProps>(), {
  disableDaysOutsideCurrentView: true,
})
const emits = defineEmits<RangeCalendarRootEmits>()
defineSlots<InstanceType<typeof RangeCalendarRoot>['$slots']>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class'), emits)
const ui = rangeCalendar()
</script>

<template>
  <RangeCalendarRoot v-slot="scope" v-bind="forwarded" :class="ui.root({ class: cn(props.class) })">
    <slot v-bind="scope">
      <SbRangeCalendarHeader
        ><SbRangeCalendarPrev><ChevronLeft class="size-4" aria-hidden="true" /></SbRangeCalendarPrev
        ><SbRangeCalendarHeading /><SbRangeCalendarNext
          ><ChevronRight class="size-4" aria-hidden="true" /></SbRangeCalendarNext
      ></SbRangeCalendarHeader>
      <div :class="ui.months()">
        <SbRangeCalendarGrid v-for="month in scope.grid" :key="month.value.toString()">
          <SbRangeCalendarGridHead
            ><SbRangeCalendarGridRow
              ><SbRangeCalendarHeadCell v-for="(day, i) in scope.weekDays" :key="i">{{
                day
              }}</SbRangeCalendarHeadCell></SbRangeCalendarGridRow
            ></SbRangeCalendarGridHead
          >
          <SbRangeCalendarGridBody
            ><SbRangeCalendarGridRow v-for="(week, i) in month.rows" :key="i"
              ><SbRangeCalendarCell v-for="day in week" :key="day.toString()" :date="day"
                ><SbRangeCalendarCellTrigger
                  :day="day"
                  :month="month.value" /></SbRangeCalendarCell></SbRangeCalendarGridRow
          ></SbRangeCalendarGridBody>
        </SbRangeCalendarGrid>
      </div>
    </slot>
  </RangeCalendarRoot>
</template>
