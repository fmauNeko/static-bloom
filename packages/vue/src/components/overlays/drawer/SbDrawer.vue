<script setup lang="ts">
import {
  DrawerRoot,
  useForwardPropsEmits,
  type DrawerRootEmits,
  type DrawerRootProps,
} from 'reka-ui'

/**
 * Swipeable drawer (Reka Drawer). `swipeDirection` picks the edge: `down` (default, bottom sheet),
 * `up` (top sheet), `left` / `right` (side panels). Supports Reka snap points.
 */
export type SbDrawerProps = DrawerRootProps

const props = defineProps<SbDrawerProps>()
const emits = defineEmits<DrawerRootEmits>()
const forwarded = useForwardPropsEmits(props, emits)
</script>

<template>
  <DrawerRoot v-slot="slotProps" v-bind="forwarded">
    <slot v-bind="slotProps" />
  </DrawerRoot>
</template>
