<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../utils'
import { reactiveOmit } from '@vueuse/core'
import {
  PaginationRoot,
  useForwardPropsEmits,
  useForwardExpose,
  type PaginationRootProps,
  type PaginationRootEmits,
} from 'reka-ui'
import { pagination, type PaginationVariants } from '../../../theme/pagination'
export interface SbPaginationProps extends PaginationRootProps {
  class?: HTMLAttributes['class']
  size?: PaginationVariants['size']
}
const props = withDefaults(defineProps<SbPaginationProps>(), { size: 'md' })
const emits = defineEmits<PaginationRootEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class', 'size'), emits)
const { forwardRef } = useForwardExpose()
</script>
<template>
  <PaginationRoot
    :ref="forwardRef"
    v-slot="slotProps"
    v-bind="forwarded"
    aria-label="Pagination"
    :data-size="size"
    :class="cn(pagination().root(), props.class)"
    ><slot v-bind="slotProps"
  /></PaginationRoot>
</template>
