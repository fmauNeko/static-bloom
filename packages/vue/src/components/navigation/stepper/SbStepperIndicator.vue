<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../utils'
import { reactiveOmit } from '@vueuse/core'
import {
  StepperIndicator,
  useForwardProps,
  useForwardExpose,
  type StepperIndicatorProps,
} from 'reka-ui'
import { stepper } from '../../../theme/stepper'
export interface SbStepperIndicatorProps extends StepperIndicatorProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<SbStepperIndicatorProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <StepperIndicator
    :ref="forwardRef"
    v-slot="slotProps"
    v-bind="forwarded"
    :class="cn(stepper().indicator(), props.class)"
    ><slot v-bind="slotProps">{{ slotProps.step }}</slot></StepperIndicator
  >
</template>
