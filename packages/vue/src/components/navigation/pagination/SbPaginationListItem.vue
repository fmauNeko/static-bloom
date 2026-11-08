<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../utils'
import { reactiveOmit } from '@vueuse/core'
import {
  PaginationListItem,
  useForwardProps,
  useForwardExpose,
  type PaginationListItemProps,
} from 'reka-ui'
import { pagination } from '../../../theme/pagination'
export interface SbPaginationListItemProps extends PaginationListItemProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<SbPaginationListItemProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <PaginationListItem
    :ref="forwardRef"
    v-bind="forwarded"
    :class="cn(pagination().item(), props.class)"
    ><slot>{{ value }}</slot></PaginationListItem
  >
</template>
