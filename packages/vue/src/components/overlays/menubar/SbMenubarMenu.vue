<script setup lang="ts">
import { MenubarMenu, useForwardProps, type MenubarMenuProps } from 'reka-ui'

/** One menu of the bar: a SbMenubarTrigger followed by its SbMenubarContent. */
export type SbMenubarMenuProps = MenubarMenuProps

const props = defineProps<SbMenubarMenuProps>()
const forwarded = useForwardProps(props)
</script>

<template>
  <MenubarMenu v-bind="forwarded">
    <slot />
  </MenubarMenu>
</template>
