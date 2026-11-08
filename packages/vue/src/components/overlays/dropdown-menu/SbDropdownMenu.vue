<script setup lang="ts">
import {
  DropdownMenuRoot,
  useForwardPropsEmits,
  type DropdownMenuRootEmits,
  type DropdownMenuRootProps,
} from 'reka-ui'

/**
 * `modal` defaults to `false`: a modal Reka menu hides the rest of the page with `aria-hidden` while
 * its focusable trigger stays inside that hidden tree (axe `aria-hidden-focus`). Opt in with `modal`
 * when outside interaction must be blocked.
 */
export type SbDropdownMenuProps = DropdownMenuRootProps

const props = withDefaults(defineProps<SbDropdownMenuProps>(), { modal: false })
const emits = defineEmits<DropdownMenuRootEmits>()
const forwarded = useForwardPropsEmits(props, emits)
</script>

<template>
  <DropdownMenuRoot v-slot="slotProps" v-bind="forwarded">
    <slot v-bind="slotProps" />
  </DropdownMenuRoot>
</template>
