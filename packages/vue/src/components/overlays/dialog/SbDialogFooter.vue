<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { Primitive, type PrimitiveProps } from 'reka-ui'
import { dialog } from '../../../theme/dialog'
import { cn } from '../../../utils'

/** Action row pinned to the bottom of the panel; actions align to the end. */
export interface SbDialogFooterProps extends PrimitiveProps {
  class?: HTMLAttributes['class']
}

const props = withDefaults(defineProps<SbDialogFooterProps>(), { as: 'div' })
</script>

<template>
  <Primitive :as="as" :as-child="asChild" :class="cn(dialog().footer(), props.class)">
    <slot />
  </Primitive>
</template>
