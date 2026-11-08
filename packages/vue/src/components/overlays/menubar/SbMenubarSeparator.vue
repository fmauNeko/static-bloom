<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { MenubarSeparator, useForwardProps, type MenubarSeparatorProps } from 'reka-ui'
import { menu } from '../../../theme/menu'
import { cn } from '../../../utils'

export interface SbMenubarSeparatorProps extends MenubarSeparatorProps {
  class?: HTMLAttributes['class']
}

const props = defineProps<SbMenubarSeparatorProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
</script>

<template>
  <MenubarSeparator v-bind="forwarded" :class="cn(menu().separator(), props.class)" />
</template>
