<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../utils'
import { reactiveOmit } from '@vueuse/core'
import { Primitive, useForwardProps, type PrimitiveProps } from 'reka-ui'
import { breadcrumb } from '../../../theme/breadcrumb'
export interface SbBreadcrumbLinkProps extends PrimitiveProps {
  class?: HTMLAttributes['class']
  href?: string
}
const props = withDefaults(defineProps<SbBreadcrumbLinkProps>(), { as: 'a' })
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
</script>
<template>
  <Primitive v-bind="forwarded" :class="cn(breadcrumb().link(), props.class)"><slot /></Primitive>
</template>
