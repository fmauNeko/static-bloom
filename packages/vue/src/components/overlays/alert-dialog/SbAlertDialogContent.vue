<script setup lang="ts">
import { computed, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  AlertDialogContent,
  AlertDialogOverlay,
  AlertDialogPortal,
  useForwardPropsEmits,
  type AlertDialogContentEmits,
  type AlertDialogContentProps,
} from 'reka-ui'
import { alertDialog, type AlertDialogVariants } from '../../../theme/alert-dialog'
import { cn } from '../../../utils'

export interface SbAlertDialogContentProps extends AlertDialogContentProps {
  class?: HTMLAttributes['class']
  /** Width preset: sm 24rem, md 32rem, lg 48rem. @default 'sm' */
  size?: AlertDialogVariants['size']
  /** Tints the top hairline, e.g. `danger` for destructive confirmations. @default 'primary' (bloom gradient) */
  intent?: AlertDialogVariants['intent']
}

defineOptions({ inheritAttrs: false })

const props = defineProps<SbAlertDialogContentProps>()
const emits = defineEmits<AlertDialogContentEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class', 'size', 'intent'), emits)
const ui = computed(() => alertDialog({ size: props.size, intent: props.intent }))
</script>

<template>
  <AlertDialogPortal>
    <AlertDialogOverlay :class="ui.overlay()" />
    <AlertDialogContent v-bind="{ ...$attrs, ...forwarded }" :class="cn(ui.content(), props.class)">
      <slot />
    </AlertDialogContent>
  </AlertDialogPortal>
</template>
