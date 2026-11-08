<script lang="ts">
import type { NumberFieldRootProps } from 'reka-ui'
import { normalizeClass, type HTMLAttributes } from 'vue'
import type { NumberFieldVariants } from '../../../theme/number-field'
export interface SbNumberFieldProps extends NumberFieldRootProps {
  readonly class?: HTMLAttributes['class']
  readonly size?: NumberFieldVariants['size']
  readonly label?: string
  readonly invalid?: boolean
}
</script>
<script setup lang="ts">
import { provide, toRef } from 'vue'
import { NumberFieldRoot, useForwardPropsEmits, type NumberFieldRootEmits } from 'reka-ui'
import { reactiveOmit } from '@vueuse/core'
import { numberField } from '../../../theme/number-field'
import SbNumberFieldInput from './SbNumberFieldInput.vue'
import SbNumberFieldIncrement from './SbNumberFieldIncrement.vue'
import SbNumberFieldDecrement from './SbNumberFieldDecrement.vue'
import { numberFieldSizeKey } from './context'
const props = withDefaults(defineProps<SbNumberFieldProps>(), { label: 'Value' })
const emit = defineEmits<NumberFieldRootEmits>()
const forwarded = useForwardPropsEmits(
  reactiveOmit(props, 'class', 'size', 'label', 'invalid'),
  emit,
)
provide(numberFieldSizeKey, toRef(props, 'size'))
</script>
<template>
  <NumberFieldRoot
    v-bind="forwarded"
    v-slot="scope"
    :aria-label="label"
    :class="numberField({ class: normalizeClass(props.class) })"
    ><slot v-bind="scope"
      ><SbNumberFieldDecrement /><SbNumberFieldInput
        :aria-label="label"
        :aria-invalid="invalid || undefined" /><SbNumberFieldIncrement /></slot
  ></NumberFieldRoot>
</template>
