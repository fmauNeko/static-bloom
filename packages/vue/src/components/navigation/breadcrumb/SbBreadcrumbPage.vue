<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../utils'
import { reactiveOmit } from '@vueuse/core'
import { Primitive, useForwardProps, type PrimitiveProps } from 'reka-ui'
import { breadcrumb } from '../../../theme/breadcrumb'
export interface SbBreadcrumbPageProps extends PrimitiveProps {
  class?: HTMLAttributes['class']
}
const props = withDefaults(defineProps<SbBreadcrumbPageProps>(), { as: 'span' })
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
</script>
<template>
  <Primitive v-bind="forwarded" aria-current="page" :class="cn(breadcrumb().page(), props.class)"
    ><slot
  /></Primitive>
</template>
