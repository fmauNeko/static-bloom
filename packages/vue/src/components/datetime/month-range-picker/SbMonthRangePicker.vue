<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  MonthRangePickerRoot,
  useForwardPropsEmits,
  type MonthRangePickerRootProps,
  type MonthRangePickerRootEmits,
} from 'reka-ui'
import { ChevronLeft, ChevronRight } from '@lucide/vue'
import { monthRangePicker } from '../../../theme/month-range-picker'
import { cn } from '../../../utils'
import {
  SbMonthRangePickerHeader,
  SbMonthRangePickerHeading,
  SbMonthRangePickerPrev,
  SbMonthRangePickerNext,
  SbMonthRangePickerGrid,
  SbMonthRangePickerGridBody,
  SbMonthRangePickerGridRow,
  SbMonthRangePickerCell,
  SbMonthRangePickerCellTrigger,
} from './parts'
export interface SbMonthRangePickerProps extends MonthRangePickerRootProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<SbMonthRangePickerProps>()
const emits = defineEmits<MonthRangePickerRootEmits>()
defineSlots<InstanceType<typeof MonthRangePickerRoot>['$slots']>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class'), emits)
const ui = monthRangePicker()
</script>
<template>
  <MonthRangePickerRoot
    v-slot="scope"
    v-bind="forwarded"
    :class="ui.root({ class: cn(props.class) })"
  >
    <slot v-bind="scope">
      <SbMonthRangePickerHeader
        ><SbMonthRangePickerPrev
          ><ChevronLeft class="size-4" aria-hidden="true" /></SbMonthRangePickerPrev
        ><SbMonthRangePickerHeading /><SbMonthRangePickerNext
          ><ChevronRight class="size-4" aria-hidden="true" /></SbMonthRangePickerNext
      ></SbMonthRangePickerHeader>
      <SbMonthRangePickerGrid
        ><SbMonthRangePickerGridBody
          ><SbMonthRangePickerGridRow v-for="(row, i) in scope.grid.rows" :key="i"
            ><SbMonthRangePickerCell v-for="month in row" :key="month.toString()" :date="month"
              ><SbMonthRangePickerCellTrigger
                :month="
                  month
                " /></SbMonthRangePickerCell></SbMonthRangePickerGridRow></SbMonthRangePickerGridBody
      ></SbMonthRangePickerGrid>
    </slot>
  </MonthRangePickerRoot>
</template>
