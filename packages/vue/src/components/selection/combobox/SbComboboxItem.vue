<script setup lang="ts">
import { computed, normalizeClass, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  ComboboxItem,
  ComboboxItemIndicator,
  injectListboxRootContext,
  useForwardPropsEmits,
  useForwardExpose,
  type ComboboxItemProps,
  type ComboboxItemEmits,
} from 'reka-ui'
import { Check } from '@lucide/vue'
import { combobox } from '../../../theme/combobox'
export interface SbComboboxItemProps extends ComboboxItemProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<SbComboboxItemProps>()
const root = injectListboxRootContext()
const disabled = computed(() => props.disabled || root.disabled.value)
const emits = defineEmits<ComboboxItemEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class'), emits)
const ui = combobox()
const { forwardRef } = useForwardExpose()
</script>
<template>
  <ComboboxItem
    :ref="forwardRef"
    v-slot="state"
    v-bind="forwarded"
    :aria-disabled="disabled || undefined"
    :class="ui.item({ class: normalizeClass(props.class) })"
    ><slot v-bind="state" /><ComboboxItemIndicator :class="ui.indicator()"
      ><Check aria-hidden="true" /></ComboboxItemIndicator
  ></ComboboxItem>
</template>
