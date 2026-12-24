<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { Primitive, useForwardProps, type PrimitiveProps } from 'reka-ui'
import { cn } from '../../../utils'
import { navbar } from '../../../theme/navbar'
export interface SbNavbarLinkProps extends PrimitiveProps {
  class?: HTMLAttributes['class']
  href?: string
  /** Marks the link as the current page. */
  current?: boolean
}
const props = withDefaults(defineProps<SbNavbarLinkProps>(), { as: 'a' })
const forwarded = useForwardProps(reactiveOmit(props, 'class', 'current'))
</script>
<template>
  <Primitive
    v-bind="forwarded"
    :aria-current="current ? 'page' : undefined"
    :class="cn(navbar().link(), props.class)"
    ><slot
  /></Primitive>
</template>
