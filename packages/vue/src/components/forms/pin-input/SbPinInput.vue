<script lang="ts">
import type { PinInputRootProps } from 'reka-ui'
import { normalizeClass, type HTMLAttributes } from 'vue'
export interface SbPinInputProps<
  Type extends 'text' | 'number' = 'text',
> extends PinInputRootProps<Type> {
  readonly class?: HTMLAttributes['class']
}
</script>
<script setup lang="ts" generic="Type extends 'text' | 'number' = 'text'">
import { PinInputRoot, useForwardPropsEmits, type PinInputRootEmits } from 'reka-ui'
import { reactiveOmit } from '@vueuse/core'
import { pinInput } from '../../../theme/pin-input'
const props = defineProps<SbPinInputProps<Type>>()
const emit = defineEmits<PinInputRootEmits<Type>>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class'), emit)
</script>
<template>
  <PinInputRoot
    v-bind="forwarded"
    v-slot="scope"
    :class="pinInput({ class: normalizeClass(props.class) })"
    ><slot v-bind="scope"
  /></PinInputRoot>
</template>
