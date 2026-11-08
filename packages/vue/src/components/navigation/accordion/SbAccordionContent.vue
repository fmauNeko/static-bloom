<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../utils'
import { reactiveOmit } from '@vueuse/core'
import {
  AccordionContent,
  useForwardProps,
  useForwardExpose,
  type AccordionContentProps,
} from 'reka-ui'
import { accordion } from '../../../theme/accordion'
export interface SbAccordionContentProps extends AccordionContentProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<SbAccordionContentProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <AccordionContent
    :ref="forwardRef"
    v-bind="forwarded"
    :class="cn(accordion().content(), props.class)"
    ><slot v-if="asChild" />
    <div v-else :class="accordion().body()"><slot /></div
  ></AccordionContent>
</template>
