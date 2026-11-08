<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../utils'
import { reactiveOmit } from '@vueuse/core'
import { Primitive, useForwardProps, type PrimitiveProps } from 'reka-ui'
import { Ellipsis } from '@lucide/vue'
import { breadcrumb } from '../../../theme/breadcrumb'
export interface SbBreadcrumbEllipsisProps extends PrimitiveProps {
  class?: HTMLAttributes['class']
  label?: string
}
const props = withDefaults(defineProps<SbBreadcrumbEllipsisProps>(), {
  as: 'span',
  label: 'More pages',
})
const forwarded = useForwardProps(reactiveOmit(props, 'class', 'label'))
</script>
<template>
  <Primitive v-bind="forwarded" :class="cn(breadcrumb().ellipsis(), props.class)"
    ><slot
      ><Ellipsis class="size-4" aria-hidden="true" /><span class="sr-only">{{ label }}</span></slot
    ></Primitive
  >
</template>
