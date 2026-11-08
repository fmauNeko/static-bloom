<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../utils'
import { reactiveOmit } from '@vueuse/core'
import { AccordionItem, useForwardProps, useForwardExpose, type AccordionItemProps } from 'reka-ui'
import { accordion } from '../../../theme/accordion'
export interface SbAccordionItemProps extends AccordionItemProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<SbAccordionItemProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <AccordionItem
    :ref="forwardRef"
    v-slot="slotProps"
    v-bind="forwarded"
    :class="cn(accordion().item(), props.class)"
    ><slot v-bind="slotProps"
  /></AccordionItem>
</template>
