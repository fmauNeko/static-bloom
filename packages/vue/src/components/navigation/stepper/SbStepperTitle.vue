<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../utils'
import { reactiveOmit } from '@vueuse/core'
import { StepperTitle, useForwardProps, useForwardExpose, type StepperTitleProps } from 'reka-ui'
import { stepper } from '../../../theme/stepper'
export interface SbStepperTitleProps extends StepperTitleProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<SbStepperTitleProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <StepperTitle :ref="forwardRef" v-bind="forwarded" :class="cn(stepper().title(), props.class)"
    ><slot
  /></StepperTitle>
</template>
