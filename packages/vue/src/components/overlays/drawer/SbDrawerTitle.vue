<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { DrawerTitle, useForwardProps, type DrawerTitleProps } from 'reka-ui'
import { drawer } from '../../../theme/drawer'
import { cn } from '../../../utils'

export interface SbDrawerTitleProps extends DrawerTitleProps {
  class?: HTMLAttributes['class']
}

const props = defineProps<SbDrawerTitleProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
</script>

<template>
  <DrawerTitle v-bind="forwarded" :class="cn(drawer().title(), props.class)">
    <slot />
  </DrawerTitle>
</template>
