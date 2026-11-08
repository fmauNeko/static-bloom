<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { DropdownMenuGroup, useForwardProps, type DropdownMenuGroupProps } from 'reka-ui'
import { menu } from '../../../theme/menu'
import { cn } from '../../../utils'

export interface SbDropdownMenuGroupProps extends DropdownMenuGroupProps {
  class?: HTMLAttributes['class']
}

const props = defineProps<SbDropdownMenuGroupProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
</script>

<template>
  <DropdownMenuGroup v-bind="forwarded" :class="cn(menu().group(), props.class)">
    <slot />
  </DropdownMenuGroup>
</template>
