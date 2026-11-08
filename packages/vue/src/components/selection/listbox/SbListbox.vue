<script setup lang="ts">
import { normalizeClass, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  ListboxRoot,
  useForwardPropsEmits,
  useForwardExpose,
  type ListboxRootProps,
  type ListboxRootEmits,
} from 'reka-ui'
import { listbox } from '../../../theme/listbox'
export interface SbListboxProps extends ListboxRootProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<SbListboxProps>()
const emits = defineEmits<ListboxRootEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class'), emits)
const { forwardRef } = useForwardExpose()
</script>
<template>
  <ListboxRoot
    :ref="forwardRef"
    v-slot="state"
    v-bind="forwarded"
    :class="listbox().root({ class: normalizeClass(props.class) })"
    ><slot v-bind="state"
  /></ListboxRoot>
</template>
