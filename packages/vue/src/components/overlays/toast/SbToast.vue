<script setup lang="ts">
import { computed, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { ToastRoot, useForwardPropsEmits, type ToastRootEmits, type ToastRootProps } from 'reka-ui'
import { toast, type ToastVariants } from '../../../theme/toast'
import { cn } from '../../../utils'

export interface SbToastProps extends ToastRootProps {
  class?: HTMLAttributes['class']
  /** Accent bar and icon colour. @default 'primary' */
  intent?: ToastVariants['intent']
  /** @default 'glass' */
  variant?: ToastVariants['variant']
}

const props = defineProps<SbToastProps>()
const emits = defineEmits<ToastRootEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class', 'intent', 'variant'), emits)
const ui = computed(() => toast({ intent: props.intent, variant: props.variant }))
</script>

<template>
  <ToastRoot v-bind="forwarded" :class="cn(ui.root(), props.class)">
    <slot />
  </ToastRoot>
</template>
