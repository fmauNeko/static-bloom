<script setup lang="ts">
import { computed, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  CalendarRoot,
  useForwardPropsEmits,
  type CalendarRootProps,
  type CalendarRootEmits,
} from 'reka-ui'
import { ChevronLeft, ChevronRight } from '@lucide/vue'
import { calendar } from '../../../theme/calendar'
import { cn } from '../../../utils'
import {
  SbCalendarHeader,
  SbCalendarHeading,
  SbCalendarPrev,
  SbCalendarNext,
  SbCalendarGrid,
  SbCalendarGridHead,
  SbCalendarGridBody,
  SbCalendarGridRow,
  SbCalendarHeadCell,
  SbCalendarCell,
  SbCalendarCellTrigger,
} from './parts'

export interface SbCalendarProps extends CalendarRootProps {
  class?: HTMLAttributes['class']
}
const props = withDefaults(defineProps<SbCalendarProps>(), { disableDaysOutsideCurrentView: true })
const emits = defineEmits<CalendarRootEmits>()
defineSlots<InstanceType<typeof CalendarRoot>['$slots']>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class'), emits)
const ui = computed(() => calendar())
</script>

<template>
  <CalendarRoot v-slot="scope" v-bind="forwarded" :class="ui.root({ class: cn(props.class) })">
    <slot v-bind="scope">
      <SbCalendarHeader>
        <SbCalendarPrev><ChevronLeft class="size-4" aria-hidden="true" /></SbCalendarPrev>
        <SbCalendarHeading />
        <SbCalendarNext><ChevronRight class="size-4" aria-hidden="true" /></SbCalendarNext>
      </SbCalendarHeader>
      <div :class="ui.months()">
        <SbCalendarGrid v-for="month in scope.grid" :key="month.value.toString()">
          <SbCalendarGridHead
            ><SbCalendarGridRow
              ><SbCalendarHeadCell v-for="(day, i) in scope.weekDays" :key="i">{{
                day
              }}</SbCalendarHeadCell></SbCalendarGridRow
            ></SbCalendarGridHead
          >
          <SbCalendarGridBody
            ><SbCalendarGridRow v-for="(week, i) in month.rows" :key="i"
              ><SbCalendarCell v-for="day in week" :key="day.toString()" :date="day"
                ><SbCalendarCellTrigger
                  :day="day"
                  :month="month.value" /></SbCalendarCell></SbCalendarGridRow
          ></SbCalendarGridBody>
        </SbCalendarGrid>
      </div>
    </slot>
  </CalendarRoot>
</template>
