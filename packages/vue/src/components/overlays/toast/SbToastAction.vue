<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { ToastAction, useForwardProps, type ToastActionProps } from 'reka-ui'
import { toast } from '../../../theme/toast'
import { cn } from '../../../utils'

export interface SbToastActionProps extends ToastActionProps {
  class?: HTMLAttributes['class']
}

const props = defineProps<SbToastActionProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
</script>

<template>
  <ToastAction v-bind="forwarded" :class="cn(toast().action(), props.class)">
    <slot />
  </ToastAction>
</template>
