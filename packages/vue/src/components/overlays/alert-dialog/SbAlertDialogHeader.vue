<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { Primitive, type PrimitiveProps } from 'reka-ui'
import { alertDialog } from '../../../theme/alert-dialog'
import { cn } from '../../../utils'

export interface SbAlertDialogHeaderProps extends PrimitiveProps {
  class?: HTMLAttributes['class']
}

const props = withDefaults(defineProps<SbAlertDialogHeaderProps>(), { as: 'div' })
</script>

<template>
  <Primitive :as="as" :as-child="asChild" :class="cn(alertDialog().header(), props.class)">
    <slot />
  </Primitive>
</template>
