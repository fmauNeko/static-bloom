<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { Primitive, useForwardProps, type PrimitiveProps } from 'reka-ui'
import { cn } from '../../../utils'
import { navbar } from '../../../theme/navbar'
export interface SbNavbarActionsProps extends PrimitiveProps {
  class?: HTMLAttributes['class']
}
const props = withDefaults(defineProps<SbNavbarActionsProps>(), { as: 'div' })
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
</script>
<template>
  <Primitive v-bind="forwarded" :class="cn(navbar().actions(), props.class)"><slot /></Primitive>
</template>
