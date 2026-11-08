<script setup lang="ts">
import {
  ContextMenuRoot,
  useForwardPropsEmits,
  type ContextMenuRootEmits,
  type ContextMenuRootProps,
} from 'reka-ui'

/**
 * `modal` defaults to `false`: a modal Reka menu hides the rest of the page with `aria-hidden` while
 * focusable controls (inventory slots, buttons) stay inside that hidden tree (axe `aria-hidden-focus`).
 * Opt in with `modal` when outside interaction must be blocked.
 */
export type SbContextMenuProps = ContextMenuRootProps

const props = withDefaults(defineProps<SbContextMenuProps>(), { modal: false })
const emits = defineEmits<ContextMenuRootEmits>()
const forwarded = useForwardPropsEmits(props, emits)
</script>

<template>
  <ContextMenuRoot v-slot="slotProps" v-bind="forwarded">
    <slot v-bind="slotProps" />
  </ContextMenuRoot>
</template>
