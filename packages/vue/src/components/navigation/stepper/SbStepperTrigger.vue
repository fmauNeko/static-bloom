<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../utils'
import { reactiveOmit } from '@vueuse/core'
import {
  StepperTrigger,
  useForwardProps,
  useForwardExpose,
  type StepperTriggerProps,
} from 'reka-ui'
import { stepper } from '../../../theme/stepper'
export interface SbStepperTriggerProps extends StepperTriggerProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<SbStepperTriggerProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <StepperTrigger
    :ref="forwardRef"
    v-bind="forwarded"
    :aria-labelledby="undefined"
    :class="cn(stepper().trigger(), props.class)"
    ><slot
  /></StepperTrigger>
</template>
