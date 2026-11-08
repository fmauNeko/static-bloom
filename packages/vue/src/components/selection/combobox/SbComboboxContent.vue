<script setup lang="ts">
import { normalizeClass, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  ComboboxPortal,
  ComboboxContent,
  ComboboxViewport,
  useForwardPropsEmits,
  useForwardExpose,
  type ComboboxContentProps,
  type ComboboxContentEmits,
  type ComboboxPortalProps,
} from 'reka-ui'
import { combobox } from '../../../theme/combobox'
export interface SbComboboxContentProps extends ComboboxContentProps {
  class?: HTMLAttributes['class']
  portalProps?: ComboboxPortalProps
}
defineOptions({ inheritAttrs: false })
const props = withDefaults(defineProps<SbComboboxContentProps>(), {
  position: 'popper',
  sideOffset: 4,
  align: 'start',
})
const emits = defineEmits<ComboboxContentEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class', 'portalProps'), emits)
const ui = combobox()
const { forwardRef } = useForwardExpose()
</script>
<template>
  <ComboboxPortal v-bind="props.portalProps"
    ><ComboboxContent
      :ref="forwardRef"
      v-bind="{ ...forwarded, ...$attrs }"
      :class="ui.content({ class: normalizeClass(props.class) })"
      ><ComboboxViewport :class="ui.viewport()"><slot /></ComboboxViewport></ComboboxContent
  ></ComboboxPortal>
</template>
