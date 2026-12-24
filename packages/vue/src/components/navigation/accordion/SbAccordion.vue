<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  AccordionRoot,
  useForwardPropsEmits,
  useForwardExpose,
  type AccordionRootProps,
  type AccordionRootEmits,
} from 'reka-ui'
import { cn } from '../../../utils'
import { accordion, type AccordionVariants } from '../../../theme/accordion'
import type { SbOption } from '../../../types'
import SbAccordionItem from './SbAccordionItem.vue'
import SbAccordionTrigger from './SbAccordionTrigger.vue'
import SbAccordionContent from './SbAccordionContent.vue'
export interface SbAccordionProps extends AccordionRootProps {
  class?: HTMLAttributes['class']
  variant?: AccordionVariants['variant']
  /** Renders one item per option; each panel's content comes from the slot named after its value. */
  items?: readonly SbOption[]
}
const props = withDefaults(defineProps<SbAccordionProps>(), { variant: 'default' })
const emits = defineEmits<AccordionRootEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class', 'variant', 'items'), emits)
const { forwardRef } = useForwardExpose()
</script>
<template>
  <AccordionRoot
    :ref="forwardRef"
    v-slot="slotProps"
    v-bind="forwarded"
    :data-variant="variant"
    :class="cn(accordion().root(), props.class)"
  >
    <template v-if="items">
      <SbAccordionItem
        v-for="item in items"
        :key="item.value"
        :value="item.value"
        :disabled="item.disabled"
      >
        <SbAccordionTrigger>{{ item.label }}</SbAccordionTrigger>
        <SbAccordionContent><slot :name="item.value" :item="item" /></SbAccordionContent>
      </SbAccordionItem>
    </template>
    <slot v-else v-bind="slotProps" />
  </AccordionRoot>
</template>
