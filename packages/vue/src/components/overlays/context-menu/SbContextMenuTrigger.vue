<script setup lang="ts">
import { ContextMenuTrigger, useForwardProps, type ContextMenuTriggerProps } from 'reka-ui'

/** Unstyled area that opens the menu on right-click / long-press at the pointer position. */
export type SbContextMenuTriggerProps = ContextMenuTriggerProps

const props = defineProps<SbContextMenuTriggerProps>()
const forwarded = useForwardProps(props)
</script>

<template>
  <ContextMenuTrigger v-bind="forwarded">
    <slot />
  </ContextMenuTrigger>
</template>
