<script setup lang="ts">
import { computed, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  DateFieldRoot,
  useForwardPropsEmits,
  type DateFieldRootProps,
  type DateFieldRootEmits,
} from 'reka-ui'
import { dateField, type DateFieldVariants } from '../../../theme/date-field'
import { SbDateFieldInput } from './parts'
import { cn } from '../../../utils'
export interface SbDateFieldProps extends DateFieldRootProps {
  class?: HTMLAttributes['class']
  size?: DateFieldVariants['size']
  invalid?: boolean
}
const props = defineProps<SbDateFieldProps>()
const emits = defineEmits<DateFieldRootEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class', 'size', 'invalid'), emits)
const ui = computed(() => dateField({ size: props.size, invalid: props.invalid }))
</script>
<template>
  <DateFieldRoot
    v-slot="scope"
    v-bind="forwarded"
    :aria-invalid="props.invalid || undefined"
    :class="ui.root({ class: cn(props.class) })"
  >
    <slot v-bind="scope"
      ><SbDateFieldInput v-for="(segment, i) in scope.segments" :key="i" :part="segment.part">{{
        segment.value
      }}</SbDateFieldInput></slot
    >
  </DateFieldRoot>
</template>
