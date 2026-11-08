<script setup lang="ts">
import {
  MenubarRadioGroup,
  useForwardPropsEmits,
  type MenubarRadioGroupEmits,
  type MenubarRadioGroupProps,
} from 'reka-ui'

/** Single-choice group; bind the selected item value with `v-model`. */
export type SbMenubarRadioGroupProps = MenubarRadioGroupProps

const props = defineProps<SbMenubarRadioGroupProps>()
const emits = defineEmits<MenubarRadioGroupEmits>()
const forwarded = useForwardPropsEmits(props, emits)
</script>

<template>
  <MenubarRadioGroup v-slot="slotProps" v-bind="forwarded">
    <slot v-bind="slotProps" />
  </MenubarRadioGroup>
</template>
