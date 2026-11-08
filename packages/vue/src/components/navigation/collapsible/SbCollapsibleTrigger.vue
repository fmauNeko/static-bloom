<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../utils'
import { reactiveOmit } from '@vueuse/core'
import {
  CollapsibleTrigger,
  useForwardProps,
  useForwardExpose,
  type CollapsibleTriggerProps,
} from 'reka-ui'
import { collapsible } from '../../../theme/collapsible'
export interface SbCollapsibleTriggerProps extends CollapsibleTriggerProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<SbCollapsibleTriggerProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <CollapsibleTrigger
    :ref="forwardRef"
    v-bind="forwarded"
    :class="cn(collapsible().trigger(), props.class)"
    ><slot
  /></CollapsibleTrigger>
</template>
