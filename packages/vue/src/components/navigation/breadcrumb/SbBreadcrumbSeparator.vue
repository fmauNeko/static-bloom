<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../utils'
import { reactiveOmit } from '@vueuse/core'
import { Primitive, useForwardProps, type PrimitiveProps } from 'reka-ui'
import { ChevronRight } from '@lucide/vue'
import { breadcrumb } from '../../../theme/breadcrumb'
export interface SbBreadcrumbSeparatorProps extends PrimitiveProps {
  class?: HTMLAttributes['class']
}
const props = withDefaults(defineProps<SbBreadcrumbSeparatorProps>(), { as: 'li' })
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
</script>
<template>
  <Primitive
    v-bind="forwarded"
    role="presentation"
    aria-hidden="true"
    :class="cn(breadcrumb().separator(), props.class)"
    ><slot><ChevronRight class="size-3 rtl:rotate-180" aria-hidden="true" /></slot
  ></Primitive>
</template>
