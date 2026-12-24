<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  YearPickerRoot,
  useForwardPropsEmits,
  type YearPickerRootProps,
  type YearPickerRootEmits,
} from 'reka-ui'
import { ChevronLeft, ChevronRight } from '@lucide/vue'
import { yearPicker } from '../../../theme/year-picker'
import { cn } from '../../../utils'
import {
  SbYearPickerHeader,
  SbYearPickerHeading,
  SbYearPickerPrev,
  SbYearPickerNext,
  SbYearPickerGrid,
  SbYearPickerGridBody,
  SbYearPickerGridRow,
  SbYearPickerCell,
  SbYearPickerCellTrigger,
} from './parts'
export interface SbYearPickerProps extends YearPickerRootProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<SbYearPickerProps>()
const emits = defineEmits<YearPickerRootEmits>()
defineSlots<InstanceType<typeof YearPickerRoot>['$slots']>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class'), emits)
const ui = yearPicker()
</script>
<template>
  <YearPickerRoot v-slot="scope" v-bind="forwarded" :class="ui.root({ class: cn(props.class) })">
    <slot v-bind="scope">
      <SbYearPickerHeader
        ><SbYearPickerPrev><ChevronLeft class="size-4" aria-hidden="true" /></SbYearPickerPrev
        ><SbYearPickerHeading /><SbYearPickerNext
          ><ChevronRight class="size-4" aria-hidden="true" /></SbYearPickerNext
      ></SbYearPickerHeader>
      <SbYearPickerGrid
        ><SbYearPickerGridBody
          ><SbYearPickerGridRow v-for="(row, i) in scope.grid.rows" :key="i"
            ><SbYearPickerCell v-for="year in row" :key="year.toString()" :date="year"
              ><SbYearPickerCellTrigger
                :year="year" /></SbYearPickerCell></SbYearPickerGridRow></SbYearPickerGridBody
      ></SbYearPickerGrid>
    </slot>
  </YearPickerRoot>
</template>
