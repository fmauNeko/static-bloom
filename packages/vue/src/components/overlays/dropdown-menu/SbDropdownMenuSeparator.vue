<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { DropdownMenuSeparator, useForwardProps, type DropdownMenuSeparatorProps } from 'reka-ui'
import { menu } from '../../../theme/menu'
import { cn } from '../../../utils'

export interface SbDropdownMenuSeparatorProps extends DropdownMenuSeparatorProps {
  class?: HTMLAttributes['class']
}

const props = defineProps<SbDropdownMenuSeparatorProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
</script>

<template>
  <DropdownMenuSeparator v-bind="forwarded" :class="cn(menu().separator(), props.class)" />
</template>
