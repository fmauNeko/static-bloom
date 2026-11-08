<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../utils'
import { reactiveOmit } from '@vueuse/core'
import {
  AccordionTrigger,
  useForwardProps,
  useForwardExpose,
  type AccordionTriggerProps,
} from 'reka-ui'
import { ChevronDown } from '@lucide/vue'
import { accordion } from '../../../theme/accordion'
export interface SbAccordionTriggerProps extends AccordionTriggerProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<SbAccordionTriggerProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <AccordionTrigger
    :ref="forwardRef"
    v-bind="forwarded"
    :class="cn(accordion().trigger(), props.class)"
    ><slot /><ChevronDown v-if="!asChild" aria-hidden="true" :class="accordion().chevron()"
  /></AccordionTrigger>
</template>
