<script setup lang="ts">
import { computed, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  CalendarCell,
  injectCalendarRootContext,
  useForwardProps,
  type CalendarCellProps,
} from 'reka-ui'
import { calendar } from '../../../theme/calendar'
import { cn } from '../../../utils'
const props = defineProps<CalendarCellProps & { class?: HTMLAttributes['class'] }>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const context = injectCalendarRootContext()
const disabled = computed(
  () =>
    context.isDateDisabled(props.date) ||
    context.isDateUnavailable?.(props.date) ||
    (context.disableDaysOutsideCurrentView.value && context.isOutsideVisibleView(props.date)),
)
</script>
<template>
  <CalendarCell
    v-bind="forwarded"
    :aria-disabled="disabled || undefined"
    :data-disabled="disabled ? '' : undefined"
    :class="cn(calendar().cell(), props.class)"
    ><slot
  /></CalendarCell>
</template>
