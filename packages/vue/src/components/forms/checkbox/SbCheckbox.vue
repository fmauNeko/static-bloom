<script lang="ts">
import type { CheckboxRootProps } from 'reka-ui'
import { normalizeClass, type HTMLAttributes } from 'vue'
import type { CheckboxVariants } from '../../../theme/checkbox'
export interface SbCheckboxProps extends CheckboxRootProps {
  readonly class?: HTMLAttributes['class']
  readonly size?: CheckboxVariants['size']
  readonly intent?: CheckboxVariants['intent']
  readonly invalid?: boolean
}
</script>
<script setup lang="ts">
import {
  CheckboxRoot,
  CheckboxIndicator,
  useForwardPropsEmits,
  useForwardExpose,
  type CheckboxRootEmits,
} from 'reka-ui'
import { reactiveOmit } from '@vueuse/core'
import { Check, Minus } from '@lucide/vue'
import { checkbox } from '../../../theme/checkbox'
const props = defineProps<SbCheckboxProps>()
const emit = defineEmits<CheckboxRootEmits>()
const forwarded = useForwardPropsEmits(
  reactiveOmit(props, 'class', 'size', 'intent', 'invalid'),
  emit,
)
const { forwardRef } = useForwardExpose()
</script>
<template>
  <CheckboxRoot
    :ref="forwardRef"
    v-bind="forwarded"
    v-slot="scope"
    :aria-invalid="invalid || undefined"
    :class="checkbox({ size, intent, class: normalizeClass(props.class) })"
    ><CheckboxIndicator class="grid place-content-center"
      ><slot v-bind="scope"
        ><Minus v-if="scope.state === 'indeterminate'" aria-hidden="true" /><Check
          v-else
          aria-hidden="true" /></slot></CheckboxIndicator
  ></CheckboxRoot>
</template>
