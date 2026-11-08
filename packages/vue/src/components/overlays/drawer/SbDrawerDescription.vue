<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { DrawerDescription, useForwardProps, type DrawerDescriptionProps } from 'reka-ui'
import { drawer } from '../../../theme/drawer'
import { cn } from '../../../utils'

export interface SbDrawerDescriptionProps extends DrawerDescriptionProps {
  class?: HTMLAttributes['class']
}

const props = defineProps<SbDrawerDescriptionProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
</script>

<template>
  <DrawerDescription v-bind="forwarded" :class="cn(drawer().description(), props.class)">
    <slot />
  </DrawerDescription>
</template>
