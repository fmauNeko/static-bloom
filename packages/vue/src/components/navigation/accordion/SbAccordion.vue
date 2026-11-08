<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../utils'
import { reactiveOmit } from '@vueuse/core'
import {
  AccordionRoot,
  useForwardPropsEmits,
  useForwardExpose,
  type AccordionRootProps,
  type AccordionRootEmits,
} from 'reka-ui'
import { accordion, type AccordionVariants } from '../../../theme/accordion'
export interface SbAccordionProps extends AccordionRootProps {
  class?: HTMLAttributes['class']
  variant?: AccordionVariants['variant']
}
const props = withDefaults(defineProps<SbAccordionProps>(), { variant: 'default' })
const emits = defineEmits<AccordionRootEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class', 'variant'), emits)
const { forwardRef } = useForwardExpose()
</script>
<template>
  <AccordionRoot
    :ref="forwardRef"
    v-slot="slotProps"
    v-bind="forwarded"
    :data-variant="variant"
    :class="cn(accordion().root(), props.class)"
    ><slot v-bind="slotProps"
  /></AccordionRoot>
</template>
