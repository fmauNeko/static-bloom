<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../utils'
import { reactiveOmit } from '@vueuse/core'
import {
  ScrollAreaRoot,
  useForwardProps,
  useForwardExpose,
  type ScrollAreaRootProps,
} from 'reka-ui'
import { scrollArea } from '../../../theme/scroll-area'
export interface SbScrollAreaProps extends ScrollAreaRootProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<SbScrollAreaProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <ScrollAreaRoot :ref="forwardRef" v-bind="forwarded" :class="cn(scrollArea().root(), props.class)"
    ><slot
  /></ScrollAreaRoot>
</template>
