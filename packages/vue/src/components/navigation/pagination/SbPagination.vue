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
import type { Intent } from '../../../types'
import { intentVars } from '../../../theme/actions-shared'
export interface SbPaginationProps extends PaginationRootProps {
  class?: HTMLAttributes['class']
  intent?: Intent
  size?: PaginationVariants['size']
}
const props = withDefaults(defineProps<SbPaginationProps>(), { size: 'md', intent: 'primary' })
const emits = defineEmits<PaginationRootEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class', 'size', 'intent'), emits)
const { forwardRef } = useForwardExpose()
</script>
<template>
  <PaginationRoot
    :ref="forwardRef"
    v-slot="slotProps"
    v-bind="forwarded"
    aria-label="Pagination"
    :data-size="size"
    :class="cn(pagination().root(), intentVars[intent], props.class)"
    ><slot v-bind="slotProps"
  /></PaginationRoot>
</template>
