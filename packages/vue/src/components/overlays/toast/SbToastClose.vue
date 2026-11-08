<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { X } from '@lucide/vue'
import { ToastClose, useForwardProps, type ToastCloseProps } from 'reka-ui'
import { toast } from '../../../theme/toast'
import { cn } from '../../../utils'

export interface SbToastCloseProps extends ToastCloseProps {
  class?: HTMLAttributes['class']
  /** Accessible name of the button. @default 'Dismiss notification' */
  label?: string
}

const props = withDefaults(defineProps<SbToastCloseProps>(), { label: 'Dismiss notification' })
const forwarded = useForwardProps(reactiveOmit(props, 'class', 'label'))
</script>

<template>
  <ToastClose v-bind="forwarded" :aria-label="label" :class="cn(toast().close(), props.class)">
    <slot><X aria-hidden="true" /></slot>
  </ToastClose>
</template>
