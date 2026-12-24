<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { Primitive, useForwardProps, type PrimitiveProps } from 'reka-ui'
import { cn } from '../../../utils'
import { navbar } from '../../../theme/navbar'
export interface SbNavbarBrandProps extends PrimitiveProps {
  class?: HTMLAttributes['class']
  href?: string
}
const props = withDefaults(defineProps<SbNavbarBrandProps>(), { as: 'a' })
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
</script>
<template>
  <Primitive v-bind="forwarded" :class="cn(navbar().brand(), props.class)"><slot /></Primitive>
</template>
