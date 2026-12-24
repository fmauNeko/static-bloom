<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  YearRangePickerRoot,
  useForwardPropsEmits,
  type YearRangePickerRootProps,
  type YearRangePickerRootEmits,
} from 'reka-ui'
import { ChevronLeft, ChevronRight } from '@lucide/vue'
import { yearRangePicker } from '../../../theme/year-range-picker'
import { cn } from '../../../utils'
import {
  SbYearRangePickerHeader,
  SbYearRangePickerHeading,
  SbYearRangePickerPrev,
  SbYearRangePickerNext,
  SbYearRangePickerGrid,
  SbYearRangePickerGridBody,
  SbYearRangePickerGridRow,
  SbYearRangePickerCell,
  SbYearRangePickerCellTrigger,
} from './parts'
export interface SbYearRangePickerProps extends YearRangePickerRootProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<SbYearRangePickerProps>()
const emits = defineEmits<YearRangePickerRootEmits>()
defineSlots<InstanceType<typeof YearRangePickerRoot>['$slots']>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class'), emits)
const ui = yearRangePicker()
</script>
<template>
  <YearRangePickerRoot
    v-slot="scope"
    v-bind="forwarded"
    :class="ui.root({ class: cn(props.class) })"
  >
    <slot v-bind="scope">
      <SbYearRangePickerHeader
        ><SbYearRangePickerPrev
          ><ChevronLeft class="size-4" aria-hidden="true" /></SbYearRangePickerPrev
        ><SbYearRangePickerHeading /><SbYearRangePickerNext
          ><ChevronRight class="size-4" aria-hidden="true" /></SbYearRangePickerNext
      ></SbYearRangePickerHeader>
      <SbYearRangePickerGrid
        ><SbYearRangePickerGridBody
          ><SbYearRangePickerGridRow v-for="(row, i) in scope.grid.rows" :key="i"
            ><SbYearRangePickerCell v-for="year in row" :key="year.toString()" :date="year"
              ><SbYearRangePickerCellTrigger
                :year="
                  year
                " /></SbYearRangePickerCell></SbYearRangePickerGridRow></SbYearRangePickerGridBody
      ></SbYearRangePickerGrid>
    </slot>
  </YearRangePickerRoot>
</template>
