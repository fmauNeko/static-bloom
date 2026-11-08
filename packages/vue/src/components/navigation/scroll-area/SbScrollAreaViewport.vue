<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../utils'
import { reactiveOmit } from '@vueuse/core'
import {
  ScrollAreaViewport,
  useForwardProps,
  useForwardExpose,
  type ScrollAreaViewportProps,
} from 'reka-ui'
import { scrollArea } from '../../../theme/scroll-area'
export interface SbScrollAreaViewportProps extends ScrollAreaViewportProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<SbScrollAreaViewportProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <ScrollAreaViewport
    :ref="forwardRef"
    v-bind="forwarded"
    :class="cn(scrollArea().viewport(), props.class)"
    ><slot
  /></ScrollAreaViewport>
</template>
