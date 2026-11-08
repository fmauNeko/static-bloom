<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../utils'
import { reactiveOmit } from '@vueuse/core'
import {
  ScrollAreaCorner,
  useForwardProps,
  useForwardExpose,
  type ScrollAreaCornerProps,
} from 'reka-ui'
import { scrollArea } from '../../../theme/scroll-area'
export interface SbScrollAreaCornerProps extends ScrollAreaCornerProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<SbScrollAreaCornerProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <ScrollAreaCorner
    :ref="forwardRef"
    v-bind="forwarded"
    :class="cn(scrollArea().corner(), props.class)"
    ><slot
  /></ScrollAreaCorner>
</template>
