<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../utils'
import { reactiveOmit } from '@vueuse/core'
import {
  CollapsibleContent,
  useForwardPropsEmits,
  useForwardExpose,
  type CollapsibleContentProps,
  type CollapsibleContentEmits,
} from 'reka-ui'
import { collapsible } from '../../../theme/collapsible'
export interface SbCollapsibleContentProps extends CollapsibleContentProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<SbCollapsibleContentProps>()
const emits = defineEmits<CollapsibleContentEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class'), emits)
const { forwardRef } = useForwardExpose()
</script>
<template>
  <CollapsibleContent
    :ref="forwardRef"
    v-bind="forwarded"
    :class="cn(collapsible().content(), props.class)"
    ><slot
  /></CollapsibleContent>
</template>
