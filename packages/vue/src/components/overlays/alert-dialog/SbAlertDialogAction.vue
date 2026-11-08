<script setup lang="ts">
import { computed, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { AlertDialogAction, useForwardProps, type AlertDialogActionProps } from 'reka-ui'
import { alertDialog, type AlertDialogVariants } from '../../../theme/alert-dialog'
import { cn } from '../../../utils'

/** Confirming action: a solid button that closes the alert dialog after its click handler runs. */
export interface SbAlertDialogActionProps extends AlertDialogActionProps {
  class?: HTMLAttributes['class']
  /** Button color, e.g. `danger` for destructive confirmations. @default 'primary' */
  intent?: AlertDialogVariants['intent']
}

const props = defineProps<SbAlertDialogActionProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class', 'intent'))
const ui = computed(() => alertDialog({ intent: props.intent }))
</script>

<template>
  <AlertDialogAction v-bind="forwarded" :class="cn(ui.action(), props.class)">
    <slot />
  </AlertDialogAction>
</template>
