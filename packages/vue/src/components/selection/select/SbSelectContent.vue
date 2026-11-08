<script setup lang="ts">
import { normalizeClass, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  SelectPortal,
  SelectContent,
  SelectViewport,
  useForwardPropsEmits,
  useForwardExpose,
  type SelectContentProps,
  type SelectContentEmits,
  type SelectPortalProps,
} from 'reka-ui'
import { select } from '../../../theme/select'
import SbSelectScrollUpButton from './SbSelectScrollUpButton.vue'
import SbSelectScrollDownButton from './SbSelectScrollDownButton.vue'
export interface SbSelectContentProps extends SelectContentProps {
  class?: HTMLAttributes['class']
  portalProps?: SelectPortalProps
}
defineOptions({ inheritAttrs: false })
const props = withDefaults(defineProps<SbSelectContentProps>(), {
  position: 'popper',
  sideOffset: 4,
})
const emits = defineEmits<SelectContentEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class', 'portalProps'), emits)
const ui = select()
const { forwardRef } = useForwardExpose()
</script>
<template>
  <SelectPortal v-bind="props.portalProps">
    <SelectContent
      :ref="forwardRef"
      v-bind="{ ...forwarded, ...$attrs }"
      :class="
        ui.content({
          class: [
            props.position === 'popper' &&
              'min-w-(--reka-select-trigger-width) max-h-(--reka-select-content-available-height)',
            normalizeClass(props.class),
          ],
        })
      "
    >
      <SbSelectScrollUpButton />
      <SelectViewport :class="ui.viewport()"><slot /></SelectViewport>
      <SbSelectScrollDownButton />
    </SelectContent>
  </SelectPortal>
</template>
