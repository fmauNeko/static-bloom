<script setup lang="ts">
import { normalizeClass, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  ComboboxAnchor,
  useForwardProps,
  useForwardExpose,
  type ComboboxAnchorProps,
} from 'reka-ui'
import { combobox } from '../../../theme/combobox'
export interface SbComboboxAnchorProps extends ComboboxAnchorProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<SbComboboxAnchorProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <ComboboxAnchor
    :ref="forwardRef"
    v-bind="forwarded"
    :class="combobox().anchor({ class: normalizeClass(props.class) })"
    ><slot
  /></ComboboxAnchor>
</template>
