<script setup lang="ts">
import { computed, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { X } from '@lucide/vue'
import {
  DialogClose,
  DialogContent,
  DialogOverlay,
  DialogPortal,
  useForwardPropsEmits,
  type DialogContentEmits,
  type DialogContentProps,
} from 'reka-ui'
import { dialog, type DialogVariants } from '../../../theme/dialog'
import { cn } from '../../../utils'

export interface SbDialogContentProps extends DialogContentProps {
  class?: HTMLAttributes['class']
  /** Width preset: sm 24rem, md 32rem, lg 48rem, xl 64rem, full = the whole viewport. @default 'md' */
  size?: DialogVariants['size']
  /** Render the close button in the top-end corner. @default true */
  showClose?: boolean
  /** Accessible name of the close button. @default 'Close' */
  closeLabel?: string
}

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<SbDialogContentProps>(), {
  showClose: true,
  closeLabel: 'Close',
})
const emits = defineEmits<DialogContentEmits>()
const forwarded = useForwardPropsEmits(
  reactiveOmit(props, 'class', 'size', 'showClose', 'closeLabel'),
  emits,
)
const ui = computed(() => dialog({ size: props.size }))
</script>

<template>
  <DialogPortal>
    <DialogOverlay :class="ui.overlay()" />
    <DialogContent v-bind="{ ...$attrs, ...forwarded }" :class="cn(ui.content(), props.class)">
      <slot />
      <DialogClose v-if="showClose" :class="ui.close()" :aria-label="closeLabel">
        <X aria-hidden="true" />
      </DialogClose>
    </DialogContent>
  </DialogPortal>
</template>
