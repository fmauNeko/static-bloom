<script lang="ts">
import type { NumberFieldDecrementProps } from 'reka-ui'
import { normalizeClass, type HTMLAttributes } from 'vue'
export interface SbNumberFieldDecrementProps extends NumberFieldDecrementProps {
  readonly class?: HTMLAttributes['class']
  readonly label?: string
}
</script>
<script setup lang="ts">
import { NumberFieldDecrement, useForwardProps } from 'reka-ui'
import { reactiveOmit } from '@vueuse/core'
import { Minus } from '@lucide/vue'
import { numberFieldButton } from '../../../theme/number-field'
const props = withDefaults(defineProps<SbNumberFieldDecrementProps>(), { label: 'Decrease' })
const forwarded = useForwardProps(reactiveOmit(props, 'class', 'label'))
</script>
<template>
  <NumberFieldDecrement
    v-bind="forwarded"
    :aria-label="label"
    :class="numberFieldButton({ class: normalizeClass(props.class) })"
    ><slot><Minus aria-hidden="true" /></slot
  ></NumberFieldDecrement>
</template>
