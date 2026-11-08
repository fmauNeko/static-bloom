<script setup lang="ts">
import { computed, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  ColorFieldRoot,
  ColorFieldInput,
  useForwardPropsEmits,
  type ColorFieldRootProps,
  type ColorFieldRootEmits,
} from 'reka-ui'
import { colorField, type ColorFieldVariants } from '../../../theme/color-field'
import { cn } from '../../../utils'

defineOptions({ inheritAttrs: false })
export interface SbColorFieldProps extends ColorFieldRootProps {
  class?: HTMLAttributes['class']
  size?: ColorFieldVariants['size']
  label?: string
  invalid?: boolean
}
const props = withDefaults(defineProps<SbColorFieldProps>(), { label: 'Color value' })
const emits = defineEmits<ColorFieldRootEmits>()
const forwarded = useForwardPropsEmits(
  reactiveOmit(props, 'class', 'size', 'label', 'invalid'),
  emits,
)
const ui = computed(() => colorField({ size: props.size }))
</script>
<template>
  <ColorFieldRoot v-bind="forwarded" :class="ui.root()">
    <ColorFieldInput
      v-bind="$attrs"
      :aria-label="label"
      :aria-invalid="invalid || undefined"
      :class="ui.input({ class: cn(props.class) })"
    />
  </ColorFieldRoot>
</template>
