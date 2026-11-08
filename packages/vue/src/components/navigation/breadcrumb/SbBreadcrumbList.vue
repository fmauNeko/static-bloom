<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../utils'
import { reactiveOmit } from '@vueuse/core'
import { Primitive, useForwardProps, type PrimitiveProps } from 'reka-ui'
import { breadcrumb } from '../../../theme/breadcrumb'
export interface SbBreadcrumbListProps extends PrimitiveProps {
  class?: HTMLAttributes['class']
}
const props = withDefaults(defineProps<SbBreadcrumbListProps>(), { as: 'ol' })
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
</script>
<template>
  <Primitive v-bind="forwarded" :class="cn(breadcrumb().list(), props.class)"><slot /></Primitive>
</template>
