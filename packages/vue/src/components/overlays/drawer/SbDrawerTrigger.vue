<script setup lang="ts">
import { DrawerTrigger, useForwardProps, type DrawerTriggerProps } from 'reka-ui'

/** Unstyled: pass `as-child` to turn your own button into the trigger. */
export type SbDrawerTriggerProps = DrawerTriggerProps

const props = defineProps<SbDrawerTriggerProps>()
const forwarded = useForwardProps(props)
</script>

<template>
  <DrawerTrigger v-bind="forwarded">
    <slot />
  </DrawerTrigger>
</template>
