<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../utils'
import { reactiveOmit } from '@vueuse/core'
import {
  StepperRoot,
  useForwardPropsEmits,
  useForwardExpose,
  type StepperRootProps,
  type StepperRootEmits,
} from 'reka-ui'
import { stepper } from '../../../theme/stepper'
export interface SbStepperProps extends StepperRootProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<SbStepperProps>()
const emits = defineEmits<StepperRootEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class'), emits)
const { forwardRef } = useForwardExpose()
</script>
<template>
  <StepperRoot
    :ref="forwardRef"
    v-slot="slotProps"
    v-bind="forwarded"
    :class="cn(stepper().root(), props.class)"
    ><slot v-bind="slotProps"
  /></StepperRoot>
</template>
