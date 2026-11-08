<script setup lang="ts">
import { computed, normalizeClass, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  AutocompleteItem,
  AutocompleteItemIndicator,
  injectListboxRootContext,
  useForwardPropsEmits,
  useForwardExpose,
  type ComboboxItemProps as AutocompleteItemProps,
  type ComboboxItemEmits as AutocompleteItemEmits,
} from 'reka-ui'
import { Check } from '@lucide/vue'
import { autocomplete } from '../../../theme/autocomplete'
export interface SbAutocompleteItemProps extends AutocompleteItemProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<SbAutocompleteItemProps>()
const root = injectListboxRootContext()
const disabled = computed(() => props.disabled || root.disabled.value)
const emits = defineEmits<AutocompleteItemEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class'), emits)
const ui = autocomplete()
const { forwardRef } = useForwardExpose()
</script>
<template>
  <AutocompleteItem
    :ref="forwardRef"
    v-slot="state"
    v-bind="forwarded"
    :aria-disabled="disabled || undefined"
    :class="ui.item({ class: normalizeClass(props.class) })"
    ><slot v-bind="state" /><AutocompleteItemIndicator :class="ui.indicator()"
      ><Check aria-hidden="true" /></AutocompleteItemIndicator
  ></AutocompleteItem>
</template>
