<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { Primitive, type PrimitiveProps } from 'reka-ui'
import { drawer } from '../../../theme/drawer'
import { cn } from '../../../utils'

export interface SbDrawerHeaderProps extends PrimitiveProps {
  class?: HTMLAttributes['class']
}

const props = withDefaults(defineProps<SbDrawerHeaderProps>(), { as: 'div' })
</script>

<template>
  <Primitive :as="as" :as-child="asChild" :class="cn(drawer().header(), props.class)">
    <slot />
  </Primitive>
</template>
