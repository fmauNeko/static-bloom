<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { MenubarTrigger, useForwardProps, type MenubarTriggerProps } from 'reka-ui'
import { menubar } from '../../../theme/menubar'
import { cn } from '../../../utils'

export interface SbMenubarTriggerProps extends MenubarTriggerProps {
  class?: HTMLAttributes['class']
}

const props = defineProps<SbMenubarTriggerProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
</script>

<template>
  <MenubarTrigger v-bind="forwarded" :class="cn(menubar().trigger(), props.class)">
    <slot />
  </MenubarTrigger>
</template>
