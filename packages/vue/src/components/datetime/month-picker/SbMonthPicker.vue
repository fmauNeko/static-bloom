<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  MonthPickerRoot,
  useForwardPropsEmits,
  type MonthPickerRootProps,
  type MonthPickerRootEmits,
} from 'reka-ui'
import { ChevronLeft, ChevronRight } from '@lucide/vue'
import { monthPicker } from '../../../theme/month-picker'
import { cn } from '../../../utils'
import {
  SbMonthPickerHeader,
  SbMonthPickerHeading,
  SbMonthPickerPrev,
  SbMonthPickerNext,
  SbMonthPickerGrid,
  SbMonthPickerGridBody,
  SbMonthPickerGridRow,
  SbMonthPickerCell,
  SbMonthPickerCellTrigger,
} from './parts'
export interface SbMonthPickerProps extends MonthPickerRootProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<SbMonthPickerProps>()
const emits = defineEmits<MonthPickerRootEmits>()
defineSlots<InstanceType<typeof MonthPickerRoot>['$slots']>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class'), emits)
const ui = monthPicker()
</script>
<template>
  <MonthPickerRoot v-slot="scope" v-bind="forwarded" :class="ui.root({ class: cn(props.class) })">
    <slot v-bind="scope">
      <SbMonthPickerHeader
        ><SbMonthPickerPrev><ChevronLeft class="size-4" aria-hidden="true" /></SbMonthPickerPrev
        ><SbMonthPickerHeading /><SbMonthPickerNext
          ><ChevronRight class="size-4" aria-hidden="true" /></SbMonthPickerNext
      ></SbMonthPickerHeader>
      <SbMonthPickerGrid
        ><SbMonthPickerGridBody
          ><SbMonthPickerGridRow v-for="(row, i) in scope.grid.rows" :key="i"
            ><SbMonthPickerCell v-for="month in row" :key="month.toString()" :date="month"
              ><SbMonthPickerCellTrigger
                :month="month" /></SbMonthPickerCell></SbMonthPickerGridRow></SbMonthPickerGridBody
      ></SbMonthPickerGrid>
    </slot>
  </MonthPickerRoot>
</template>
