<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../utils'
import { reactiveOmit } from '@vueuse/core'
import {
  ScrollAreaScrollbar,
  useForwardProps,
  useForwardExpose,
  type ScrollAreaScrollbarProps,
} from 'reka-ui'
import { scrollArea } from '../../../theme/scroll-area'
export interface SbScrollAreaScrollbarProps extends ScrollAreaScrollbarProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<SbScrollAreaScrollbarProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <ScrollAreaScrollbar
    :ref="forwardRef"
    v-bind="forwarded"
    :class="cn(scrollArea().scrollbar(), props.class)"
    ><slot
  /></ScrollAreaScrollbar>
</template>
