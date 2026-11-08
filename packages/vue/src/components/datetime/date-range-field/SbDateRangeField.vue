<script setup lang="ts">
import { computed, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  DateRangeFieldRoot,
  useForwardPropsEmits,
  type DateRangeFieldRootProps,
  type DateRangeFieldRootEmits,
} from 'reka-ui'
import { dateRangeField } from '../../../theme/date-range-field'
import type { DateFieldVariants } from '../../../theme/date-field'
import { SbDateRangeFieldInput } from './parts'
import { cn } from '../../../utils'
export interface SbDateRangeFieldProps extends DateRangeFieldRootProps {
  class?: HTMLAttributes['class']
  size?: DateFieldVariants['size']
  invalid?: boolean
}
const props = defineProps<SbDateRangeFieldProps>()
const emits = defineEmits<DateRangeFieldRootEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class', 'size', 'invalid'), emits)
const ui = computed(() => dateRangeField({ size: props.size, invalid: props.invalid }))
</script>
<template>
  <DateRangeFieldRoot
    v-slot="scope"
    v-bind="forwarded"
    :aria-invalid="props.invalid || undefined"
    :class="ui.root({ class: cn(props.class) })"
  >
    <slot v-bind="scope">
      <SbDateRangeFieldInput
        v-for="(segment, i) in scope.segments.start"
        :key="`start-${i}`"
        :part="segment.part"
        type="start"
        >{{ segment.value }}</SbDateRangeFieldInput
      >
      <span :class="ui.separator()" aria-hidden="true">–</span>
      <SbDateRangeFieldInput
        v-for="(segment, i) in scope.segments.end"
        :key="`end-${i}`"
        :part="segment.part"
        type="end"
        >{{ segment.value }}</SbDateRangeFieldInput
      >
    </slot>
  </DateRangeFieldRoot>
</template>
