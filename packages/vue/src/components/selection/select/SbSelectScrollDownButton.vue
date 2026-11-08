<script setup lang="ts">
import { normalizeClass, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  SelectScrollDownButton,
  useForwardProps,
  useForwardExpose,
  type SelectScrollDownButtonProps,
} from 'reka-ui'
import { ChevronDown } from '@lucide/vue'
import { select } from '../../../theme/select'
export interface SbSelectScrollDownButtonProps extends SelectScrollDownButtonProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<SbSelectScrollDownButtonProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <SelectScrollDownButton
    :ref="forwardRef"
    v-bind="forwarded"
    :class="select().scrollButton({ class: normalizeClass(props.class) })"
    ><slot><ChevronDown aria-hidden="true" /></slot
  ></SelectScrollDownButton>
</template>
