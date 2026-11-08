<script setup lang="ts">
import { DrawerClose, useForwardProps, type DrawerCloseProps } from 'reka-ui'

/** Unstyled: closes the drawer. Use `as-child` with your own button. */
export type SbDrawerCloseProps = DrawerCloseProps

const props = defineProps<SbDrawerCloseProps>()
const forwarded = useForwardProps(props)
</script>

<template>
  <DrawerClose v-bind="forwarded">
    <slot />
  </DrawerClose>
</template>
