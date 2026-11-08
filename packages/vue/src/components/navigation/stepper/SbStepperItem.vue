<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../utils'
import { reactiveOmit } from '@vueuse/core'
import { StepperItem, useForwardProps, useForwardExpose, type StepperItemProps } from 'reka-ui'
import { stepper } from '../../../theme/stepper'
export interface SbStepperItemProps extends StepperItemProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<SbStepperItemProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <StepperItem
    :ref="forwardRef"
    v-slot="slotProps"
    v-bind="forwarded"
    :class="cn(stepper().item(), props.class)"
    ><slot v-bind="slotProps"
  /></StepperItem>
</template>
