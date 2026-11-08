<script setup lang="ts">
import { computed, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { DropdownMenuLabel, useForwardProps, type DropdownMenuLabelProps } from 'reka-ui'
import { menu } from '../../../theme/menu'
import { cn } from '../../../utils'

/** Mono eyebrow heading for a group of items. */
export interface SbDropdownMenuLabelProps extends DropdownMenuLabelProps {
  class?: HTMLAttributes['class']
  /** Indent to line up with checkbox and radio items. @default false */
  inset?: boolean
}

const props = withDefaults(defineProps<SbDropdownMenuLabelProps>(), { inset: false })
const forwarded = useForwardProps(reactiveOmit(props, 'class', 'inset'))
const ui = computed(() => menu({ inset: props.inset }))
</script>

<template>
  <DropdownMenuLabel v-bind="forwarded" :class="cn(ui.label(), props.class)">
    <slot />
  </DropdownMenuLabel>
</template>
