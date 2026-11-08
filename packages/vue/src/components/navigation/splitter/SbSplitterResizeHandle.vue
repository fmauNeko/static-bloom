<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../utils'
import { reactiveOmit } from '@vueuse/core'
import {
  SplitterResizeHandle,
  useForwardPropsEmits,
  useForwardExpose,
  type SplitterResizeHandleProps,
  type SplitterResizeHandleEmits,
} from 'reka-ui'
import { GripVertical } from '@lucide/vue'
import { splitter } from '../../../theme/splitter'
export interface SbSplitterResizeHandleProps extends SplitterResizeHandleProps {
  class?: HTMLAttributes['class']
  label?: string
}
const props = withDefaults(defineProps<SbSplitterResizeHandleProps>(), { label: 'Resize panels' })
const emits = defineEmits<SplitterResizeHandleEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class', 'label'), emits)
const { forwardRef } = useForwardExpose()
</script>
<template>
  <SplitterResizeHandle
    :ref="forwardRef"
    v-bind="forwarded"
    :aria-label="label"
    :class="cn(splitter().handle(), props.class)"
    ><slot><GripVertical aria-hidden="true" :class="splitter().grip()" /></slot
  ></SplitterResizeHandle>
</template>
