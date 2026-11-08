<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../utils'
import { reactiveOmit } from '@vueuse/core'
import {
  CollapsibleRoot,
  useForwardPropsEmits,
  useForwardExpose,
  type CollapsibleRootProps,
  type CollapsibleRootEmits,
} from 'reka-ui'
import { collapsible } from '../../../theme/collapsible'
export interface SbCollapsibleProps extends CollapsibleRootProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<SbCollapsibleProps>()
const emits = defineEmits<CollapsibleRootEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class'), emits)
const { forwardRef } = useForwardExpose()
</script>
<template>
  <CollapsibleRoot
    :ref="forwardRef"
    v-slot="slotProps"
    v-bind="forwarded"
    :class="cn(collapsible().root(), props.class)"
    ><slot v-bind="slotProps"
  /></CollapsibleRoot>
</template>
