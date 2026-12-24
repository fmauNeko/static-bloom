<script setup lang="ts">
import { computed, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import type { CalendarDateTime, Time, ZonedDateTime } from '@internationalized/date'
import { TimeRangeFieldRoot, useForwardPropsEmits, type TimeRangeFieldRootProps } from 'reka-ui'
import { timeRangeField } from '../../../theme/time-range-field'
import type { DateFieldVariants } from '../../../theme/date-field'
import { SbTimeRangeFieldInput } from './parts'
import { cn } from '../../../utils'
export interface SbTimeRangeFieldProps extends TimeRangeFieldRootProps {
  class?: HTMLAttributes['class']
  size?: DateFieldVariants['size']
  invalid?: boolean
}
type TimeValue = Time | CalendarDateTime | ZonedDateTime
const props = defineProps<SbTimeRangeFieldProps>()
// Spelled out: reka-ui does not export the range type of its own emits, so the declaration of this
// component could not name it.
const emits = defineEmits<{
  'update:modelValue': [date: { start: TimeValue | undefined; end: TimeValue | undefined }]
  'update:placeholder': [date: TimeValue]
}>()
defineSlots<InstanceType<typeof TimeRangeFieldRoot>['$slots']>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class', 'size', 'invalid'), emits)
const ui = computed(() => timeRangeField({ size: props.size, invalid: props.invalid }))
</script>
<template>
  <TimeRangeFieldRoot
    v-slot="scope"
    v-bind="forwarded"
    :aria-invalid="props.invalid || undefined"
    :class="ui.root({ class: cn(props.class) })"
  >
    <slot v-bind="scope">
      <SbTimeRangeFieldInput
        v-for="(segment, i) in scope.segments.start"
        :key="`start-${i}`"
        :part="segment.part"
        type="start"
        >{{ segment.value }}</SbTimeRangeFieldInput
      >
      <span :class="ui.separator()" aria-hidden="true">–</span>
      <SbTimeRangeFieldInput
        v-for="(segment, i) in scope.segments.end"
        :key="`end-${i}`"
        :part="segment.part"
        type="end"
        >{{ segment.value }}</SbTimeRangeFieldInput
      >
    </slot>
  </TimeRangeFieldRoot>
</template>
