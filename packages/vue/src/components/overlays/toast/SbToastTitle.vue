<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { ToastTitle, useForwardProps, type ToastTitleProps } from 'reka-ui'
import { toast } from '../../../theme/toast'
import { cn } from '../../../utils'

export interface SbToastTitleProps extends ToastTitleProps {
  class?: HTMLAttributes['class']
}

const props = defineProps<SbToastTitleProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
</script>

<template>
  <ToastTitle v-bind="forwarded" :class="cn(toast().title(), props.class)">
    <slot />
  </ToastTitle>
</template>
