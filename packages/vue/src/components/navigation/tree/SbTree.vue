<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { TreeRootProps } from 'reka-ui'
export interface SbTreeProps<T extends object, M extends boolean = false> extends TreeRootProps<
  T,
  T,
  M
> {
  class?: HTMLAttributes['class']
}
</script>
<script setup lang="ts" generic="T extends object, M extends boolean = false">
import { reactiveOmit } from '@vueuse/core'
import { cn } from '../../../utils'
import { TreeRoot, useForwardPropsEmits, useForwardExpose, type TreeRootEmits } from 'reka-ui'
import { tree } from '../../../theme/tree'
const props = defineProps<SbTreeProps<T, M>>()
const emits = defineEmits<TreeRootEmits<T, M>>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class'), emits)
const { forwardRef } = useForwardExpose()
</script>
<template>
  <TreeRoot
    :ref="forwardRef"
    v-slot="slotProps"
    v-bind="forwarded"
    :get-key="props.getKey"
    :items="props.items"
    :multiple="props.multiple"
    :class="cn(tree().root(), props.class)"
    ><slot v-bind="slotProps"
  /></TreeRoot>
</template>
