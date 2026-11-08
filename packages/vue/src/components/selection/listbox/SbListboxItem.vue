<script setup lang="ts">
import { computed, normalizeClass, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  ListboxItem,
  ListboxItemIndicator,
  injectListboxRootContext,
  useForwardPropsEmits,
  useForwardExpose,
  type ListboxItemProps,
  type ListboxItemEmits,
} from 'reka-ui'
import { Check } from '@lucide/vue'
import { listbox } from '../../../theme/listbox'
export interface SbListboxItemProps extends ListboxItemProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<SbListboxItemProps>()
const root = injectListboxRootContext()
const disabled = computed(() => props.disabled || root.disabled.value)
const emits = defineEmits<ListboxItemEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class'), emits)
const ui = listbox()
const { forwardRef } = useForwardExpose()
</script>
<template>
  <ListboxItem
    :ref="forwardRef"
    v-slot="state"
    v-bind="forwarded"
    :aria-disabled="disabled || undefined"
    :class="ui.item({ class: normalizeClass(props.class) })"
    ><slot v-bind="state" /><ListboxItemIndicator :class="ui.indicator()"
      ><Check aria-hidden="true" /></ListboxItemIndicator
  ></ListboxItem>
</template>
