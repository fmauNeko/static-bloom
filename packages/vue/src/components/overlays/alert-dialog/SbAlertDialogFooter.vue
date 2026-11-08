<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { Primitive, type PrimitiveProps } from 'reka-ui'
import { alertDialog } from '../../../theme/alert-dialog'
import { cn } from '../../../utils'

/** Action row: put SbAlertDialogCancel first and SbAlertDialogAction last. */
export interface SbAlertDialogFooterProps extends PrimitiveProps {
  class?: HTMLAttributes['class']
}

const props = withDefaults(defineProps<SbAlertDialogFooterProps>(), { as: 'div' })
</script>

<template>
  <Primitive :as="as" :as-child="asChild" :class="cn(alertDialog().footer(), props.class)">
    <slot />
  </Primitive>
</template>
