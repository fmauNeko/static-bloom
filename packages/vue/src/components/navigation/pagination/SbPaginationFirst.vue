<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../utils'
import { reactiveOmit } from '@vueuse/core'
import {
  PaginationFirst,
  useForwardProps,
  useForwardExpose,
  type PaginationFirstProps,
} from 'reka-ui'
import { ChevronsLeft } from '@lucide/vue'
import { pagination } from '../../../theme/pagination'
export interface SbPaginationFirstProps extends PaginationFirstProps {
  class?: HTMLAttributes['class']
  label?: string
}
const props = withDefaults(defineProps<SbPaginationFirstProps>(), { label: 'First Page' })
const forwarded = useForwardProps(reactiveOmit(props, 'class', 'label'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <PaginationFirst
    :ref="forwardRef"
    v-bind="forwarded"
    :aria-label="label"
    :class="cn(pagination().item(), props.class)"
    ><slot><ChevronsLeft class="size-4 rtl:rotate-180" aria-hidden="true" /></slot
  ></PaginationFirst>
</template>
