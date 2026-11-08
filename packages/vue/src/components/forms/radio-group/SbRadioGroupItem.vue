<script lang="ts">
import type { RadioGroupItemProps } from 'reka-ui'
import { normalizeClass, type HTMLAttributes } from 'vue'
import type { RadioGroupItemVariants } from '../../../theme/radio-group'
export interface SbRadioGroupItemProps extends RadioGroupItemProps {
  readonly class?: HTMLAttributes['class']
  readonly size?: RadioGroupItemVariants['size']
  readonly intent?: RadioGroupItemVariants['intent']
  readonly invalid?: boolean
}
</script>
<script setup lang="ts">
import {
  RadioGroupItem,
  RadioGroupIndicator,
  Label,
  useId,
  useForwardPropsEmits,
  type RadioGroupItemEmits,
} from 'reka-ui'
import { reactiveOmit } from '@vueuse/core'
import { radioGroupItem } from '../../../theme/radio-group'
defineOptions({ inheritAttrs: false })
const props = defineProps<SbRadioGroupItemProps>()
const emit = defineEmits<RadioGroupItemEmits>()
const forwarded = useForwardPropsEmits(
  reactiveOmit(props, 'class', 'size', 'intent', 'invalid'),
  emit,
)
const id = useId(props.id)
</script>
<template>
  <div class="inline-flex items-center gap-2.5">
    <RadioGroupItem
      v-bind="{ ...$attrs, ...forwarded }"
      :id="id"
      :aria-invalid="invalid || undefined"
      :class="radioGroupItem({ size, intent, class: normalizeClass(props.class) })"
      ><RadioGroupIndicator class="size-2 rounded-full bg-current" /></RadioGroupItem
    ><Label
      v-if="$slots['default'] || $slots['label']"
      :for="id"
      class="cursor-pointer text-sm text-fg"
      ><slot name="label"><slot /></slot
    ></Label>
  </div>
</template>
