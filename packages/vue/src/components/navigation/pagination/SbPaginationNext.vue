<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../utils'
import { reactiveOmit } from '@vueuse/core'
import {
  PaginationNext,
  useForwardProps,
  useForwardExpose,
  type PaginationNextProps,
} from 'reka-ui'
import { ChevronRight } from '@lucide/vue'
import { pagination } from '../../../theme/pagination'
export interface SbPaginationNextProps extends PaginationNextProps {
  class?: HTMLAttributes['class']
  label?: string
}
const props = withDefaults(defineProps<SbPaginationNextProps>(), { label: 'Next Page' })
const forwarded = useForwardProps(reactiveOmit(props, 'class', 'label'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <PaginationNext
    :ref="forwardRef"
    v-bind="forwarded"
    :aria-label="label"
    :class="cn(pagination().item(), props.class)"
    ><slot><ChevronRight class="size-4 rtl:rotate-180" aria-hidden="true" /></slot
  ></PaginationNext>
</template>
