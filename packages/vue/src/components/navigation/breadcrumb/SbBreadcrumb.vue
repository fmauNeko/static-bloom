<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../utils'
import { reactiveOmit } from '@vueuse/core'
import { Primitive, useForwardProps, type PrimitiveProps } from 'reka-ui'
import { breadcrumb } from '../../../theme/breadcrumb'
export interface SbBreadcrumbProps extends PrimitiveProps {
  class?: HTMLAttributes['class']
  label?: string
}
const props = withDefaults(defineProps<SbBreadcrumbProps>(), { as: 'nav', label: 'Breadcrumb' })
const forwarded = useForwardProps(reactiveOmit(props, 'class', 'label'))
</script>
<template>
  <Primitive v-bind="forwarded" :aria-label="label" :class="cn(breadcrumb().root(), props.class)"
    ><slot
  /></Primitive>
</template>
