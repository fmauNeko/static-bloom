<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../utils'
import { reactiveOmit } from '@vueuse/core'
import {
  StepperSeparator,
  useForwardProps,
  useForwardExpose,
  type StepperSeparatorProps,
} from 'reka-ui'
import { stepper } from '../../../theme/stepper'
export interface SbStepperSeparatorProps extends StepperSeparatorProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<SbStepperSeparatorProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <StepperSeparator
    :ref="forwardRef"
    v-bind="forwarded"
    :class="cn(stepper().separator(), props.class)"
    ><slot
  /></StepperSeparator>
</template>
