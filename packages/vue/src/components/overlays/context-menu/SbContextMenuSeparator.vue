<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { ContextMenuSeparator, useForwardProps, type ContextMenuSeparatorProps } from 'reka-ui'
import { menu } from '../../../theme/menu'
import { cn } from '../../../utils'

export interface SbContextMenuSeparatorProps extends ContextMenuSeparatorProps {
  class?: HTMLAttributes['class']
}

const props = defineProps<SbContextMenuSeparatorProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
</script>

<template>
  <ContextMenuSeparator v-bind="forwarded" :class="cn(menu().separator(), props.class)" />
</template>
