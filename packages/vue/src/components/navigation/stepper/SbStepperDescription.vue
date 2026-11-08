<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../utils'
import { reactiveOmit } from '@vueuse/core'
import {
  StepperDescription,
  useForwardProps,
  useForwardExpose,
  type StepperDescriptionProps,
} from 'reka-ui'
import { stepper } from '../../../theme/stepper'
export interface SbStepperDescriptionProps extends StepperDescriptionProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<SbStepperDescriptionProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <StepperDescription
    :ref="forwardRef"
    v-bind="forwarded"
    :class="cn(stepper().description(), props.class)"
    ><slot
  /></StepperDescription>
</template>
