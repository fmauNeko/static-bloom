<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { DrawerHandle, useForwardProps, type DrawerHandleProps } from 'reka-ui'
import { drawer } from '../../../theme/drawer'
import { cn } from '../../../utils'

/** Decorative grab bar (aria-hidden); SbDrawerContent renders one unless `show-handle` is false. */
export interface SbDrawerHandleProps extends DrawerHandleProps {
  class?: HTMLAttributes['class']
}

const props = defineProps<SbDrawerHandleProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
</script>

<template>
  <DrawerHandle v-bind="forwarded" :class="cn(drawer().handle(), props.class)">
    <slot />
  </DrawerHandle>
</template>
