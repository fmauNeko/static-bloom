<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../utils'
import { reactiveOmit } from '@vueuse/core'
import {
  PaginationList,
  useForwardProps,
  useForwardExpose,
  type PaginationListProps,
} from 'reka-ui'
import { pagination } from '../../../theme/pagination'
export interface SbPaginationListProps extends PaginationListProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<SbPaginationListProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <PaginationList
    :ref="forwardRef"
    v-slot="slotProps"
    v-bind="forwarded"
    :class="cn(pagination().list(), props.class)"
    ><slot v-bind="slotProps"
  /></PaginationList>
</template>
