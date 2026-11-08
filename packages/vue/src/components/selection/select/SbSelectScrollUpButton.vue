<script setup lang="ts">
import { normalizeClass, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  SelectScrollUpButton,
  useForwardProps,
  useForwardExpose,
  type SelectScrollUpButtonProps,
} from 'reka-ui'
import { ChevronUp } from '@lucide/vue'
import { select } from '../../../theme/select'
export interface SbSelectScrollUpButtonProps extends SelectScrollUpButtonProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<SbSelectScrollUpButtonProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <SelectScrollUpButton
    :ref="forwardRef"
    v-bind="forwarded"
    :class="select().scrollButton({ class: normalizeClass(props.class) })"
    ><slot><ChevronUp aria-hidden="true" /></slot
  ></SelectScrollUpButton>
</template>
