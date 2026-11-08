<script setup lang="ts">
import { computed, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  SelectTrigger,
  SelectIcon,
  injectSelectRootContext,
  useForwardProps,
  useForwardExpose,
  type SelectTriggerProps,
} from 'reka-ui'
import { ChevronDown } from '@lucide/vue'
import { cn } from '../../../utils'
import { select, selectionInput, type SelectVariants } from '../../../theme/select'
export interface SbSelectTriggerProps extends SelectTriggerProps {
  class?: HTMLAttributes['class']
  size?: SelectVariants['size']
  invalid?: boolean
}
const props = defineProps<SbSelectTriggerProps>()
const root = injectSelectRootContext()
const forwarded = useForwardProps(reactiveOmit(props, 'class', 'size', 'invalid'))
const ui = select()
const classes = computed(() =>
  cn(selectionInput({ size: props.size, invalid: props.invalid }), ui.trigger(), props.class),
)
const { forwardRef } = useForwardExpose()
</script>
<template>
  <SelectTrigger
    :ref="forwardRef"
    v-bind="forwarded"
    :class="classes"
    :aria-invalid="props.invalid || undefined"
    :tabindex="root.open.value ? -1 : undefined"
  >
    <slot /><SelectIcon as-child><ChevronDown :class="ui.icon()" aria-hidden="true" /></SelectIcon>
  </SelectTrigger>
</template>
