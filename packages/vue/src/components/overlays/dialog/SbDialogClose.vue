<script setup lang="ts">
import { DialogClose, useForwardProps, type DialogCloseProps } from 'reka-ui'

/** Unstyled: closes the dialog. Use `as-child` with your own button (e.g. a footer action). */
export type SbDialogCloseProps = DialogCloseProps

const props = defineProps<SbDialogCloseProps>()
const forwarded = useForwardProps(props)
</script>

<template>
  <DialogClose v-bind="forwarded">
    <slot />
  </DialogClose>
</template>
