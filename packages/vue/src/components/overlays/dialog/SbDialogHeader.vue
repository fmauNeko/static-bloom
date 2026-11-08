<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { Primitive, type PrimitiveProps } from 'reka-ui'
import { dialog } from '../../../theme/dialog'
import { cn } from '../../../utils'

export interface SbDialogHeaderProps extends PrimitiveProps {
  class?: HTMLAttributes['class']
}

const props = withDefaults(defineProps<SbDialogHeaderProps>(), { as: 'div' })
</script>

<template>
  <Primitive :as="as" :as-child="asChild" :class="cn(dialog().header(), props.class)">
    <slot />
  </Primitive>
</template>
