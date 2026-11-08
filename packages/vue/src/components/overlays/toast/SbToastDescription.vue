<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { ToastDescription, useForwardProps, type ToastDescriptionProps } from 'reka-ui'
import { toast } from '../../../theme/toast'
import { cn } from '../../../utils'

export interface SbToastDescriptionProps extends ToastDescriptionProps {
  class?: HTMLAttributes['class']
}

const props = defineProps<SbToastDescriptionProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
</script>

<template>
  <ToastDescription v-bind="forwarded" :class="cn(toast().description(), props.class)">
    <slot />
  </ToastDescription>
</template>
