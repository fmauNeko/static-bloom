<script setup lang="ts">
import { normalizeClass, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  SelectItem,
  SelectItemText,
  SelectItemIndicator,
  useForwardPropsEmits,
  useForwardExpose,
  type SelectItemProps,
  type SelectItemEmits,
} from 'reka-ui'
import { Check } from '@lucide/vue'
import { select } from '../../../theme/select'
export interface SbSelectItemProps extends SelectItemProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<SbSelectItemProps>()
const emits = defineEmits<SelectItemEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class'), emits)
const ui = select()
const { forwardRef } = useForwardExpose()
</script>
<template>
  <SelectItem
    :ref="forwardRef"
    v-bind="forwarded"
    :class="ui.item({ class: normalizeClass(props.class) })"
    ><SelectItemText><slot /></SelectItemText
    ><SelectItemIndicator :class="ui.indicator()"><Check aria-hidden="true" /></SelectItemIndicator
  ></SelectItem>
</template>
