<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { Primitive, type PrimitiveProps } from 'reka-ui'
import { dialog } from '../../../theme/dialog'
import { cn } from '../../../utils'

/** Scrolling middle region between header and footer. */
export interface SbDialogBodyProps extends PrimitiveProps {
  class?: HTMLAttributes['class']
}

const props = withDefaults(defineProps<SbDialogBodyProps>(), { as: 'div' })
</script>

<template>
  <Primitive :as="as" :as-child="asChild" :class="cn(dialog().body(), props.class)">
    <slot />
  </Primitive>
</template>
