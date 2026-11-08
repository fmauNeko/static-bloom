<script setup lang="ts">
import { computed, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  RangeCalendarCell,
  injectRangeCalendarRootContext,
  useForwardProps,
  type RangeCalendarCellProps,
} from 'reka-ui'
import { rangeCalendar } from '../../../theme/range-calendar'
import { cn } from '../../../utils'
const props = defineProps<RangeCalendarCellProps & { class?: HTMLAttributes['class'] }>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const context = injectRangeCalendarRootContext()
const disabled = computed(
  () =>
    context.isDateDisabled(props.date) ||
    context.isDateUnavailable?.(props.date) ||
    (context.disableDaysOutsideCurrentView.value && context.isOutsideVisibleView(props.date)),
)
</script>
<template>
  <RangeCalendarCell
    v-bind="forwarded"
    :aria-disabled="disabled || undefined"
    :data-disabled="disabled ? '' : undefined"
    :class="cn(rangeCalendar().cell(), props.class)"
    ><slot
  /></RangeCalendarCell>
</template>
