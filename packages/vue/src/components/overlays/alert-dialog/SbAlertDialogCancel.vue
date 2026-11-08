<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { AlertDialogCancel, useForwardProps, type AlertDialogCancelProps } from 'reka-ui'
import { alertDialog } from '../../../theme/alert-dialog'
import { cn } from '../../../utils'

/** Safe choice: a ghost button that receives focus when the alert dialog opens. */
export interface SbAlertDialogCancelProps extends AlertDialogCancelProps {
  class?: HTMLAttributes['class']
}

const props = defineProps<SbAlertDialogCancelProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
</script>

<template>
  <AlertDialogCancel v-bind="forwarded" :class="cn(alertDialog().cancel(), props.class)">
    <slot />
  </AlertDialogCancel>
</template>
