<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../utils'
import { reactiveOmit } from '@vueuse/core'
import {
  ScrollAreaThumb,
  useForwardProps,
  useForwardExpose,
  type ScrollAreaThumbProps,
} from 'reka-ui'
import { scrollArea } from '../../../theme/scroll-area'
export interface SbScrollAreaThumbProps extends ScrollAreaThumbProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<SbScrollAreaThumbProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <ScrollAreaThumb
    :ref="forwardRef"
    v-bind="forwarded"
    :class="cn(scrollArea().thumb(), props.class)"
    ><slot
  /></ScrollAreaThumb>
</template>
