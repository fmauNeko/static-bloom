<script lang="ts">
import type { NumberFieldIncrementProps } from 'reka-ui'
import { normalizeClass, type HTMLAttributes } from 'vue'
export interface SbNumberFieldIncrementProps extends NumberFieldIncrementProps {
  readonly class?: HTMLAttributes['class']
  readonly label?: string
}
</script>
<script setup lang="ts">
import { NumberFieldIncrement, useForwardProps } from 'reka-ui'
import { reactiveOmit } from '@vueuse/core'
import { Plus } from '@lucide/vue'
import { numberFieldButton } from '../../../theme/number-field'
const props = withDefaults(defineProps<SbNumberFieldIncrementProps>(), { label: 'Increase' })
const forwarded = useForwardProps(reactiveOmit(props, 'class', 'label'))
</script>
<template>
  <NumberFieldIncrement
    v-bind="forwarded"
    :aria-label="label"
    :class="numberFieldButton({ class: normalizeClass(props.class) })"
    ><slot><Plus aria-hidden="true" /></slot
  ></NumberFieldIncrement>
</template>
