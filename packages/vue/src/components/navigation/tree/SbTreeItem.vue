<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { TreeItemProps } from 'reka-ui'
export interface SbTreeItemProps<T extends object> extends TreeItemProps<T> {
  class?: HTMLAttributes['class']
  hasChildren?: boolean
}
</script>
<script setup lang="ts" generic="T extends object">
import { reactiveOmit } from '@vueuse/core'
import { cn } from '../../../utils'
import { TreeItem, useForwardPropsEmits, useForwardExpose, type TreeItemEmits } from 'reka-ui'
import { ChevronRight } from '@lucide/vue'
import { tree } from '../../../theme/tree'
const props = defineProps<SbTreeItemProps<T>>()
const emits = defineEmits<TreeItemEmits<T>>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class', 'hasChildren'), emits)
const { forwardRef } = useForwardExpose()
</script>
<template>
  <TreeItem
    :ref="forwardRef"
    v-slot="slotProps"
    v-bind="forwarded"
    :value="props.value"
    :level="props.level"
    :style="{ '--sb-tree-level': level }"
    :class="cn(tree().item(), props.class)"
    ><template v-if="!asChild"
      ><ChevronRight v-if="hasChildren" aria-hidden="true" :class="tree().chevron()" /><span
        v-else
        class="size-4 shrink-0"
        aria-hidden="true" /></template
    ><slot v-bind="slotProps"
  /></TreeItem>
</template>
