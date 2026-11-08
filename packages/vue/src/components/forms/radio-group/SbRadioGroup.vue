<script lang="ts">
import type { RadioGroupRootProps } from 'reka-ui'
import { normalizeClass, type HTMLAttributes } from 'vue'
export interface SbRadioGroupProps extends RadioGroupRootProps {
  readonly class?: HTMLAttributes['class']
}
</script>
<script setup lang="ts">
import { nextTick } from 'vue'
import { RadioGroupRoot, useForwardPropsEmits, type RadioGroupRootEmits } from 'reka-ui'
import { reactiveOmit } from '@vueuse/core'
import { radioGroup } from '../../../theme/radio-group'
const props = defineProps<SbRadioGroupProps>()
const emit = defineEmits<RadioGroupRootEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class'), emit)
async function selectFocusedRadio(event: KeyboardEvent) {
  if (props.disabled || !['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key))
    return
  const group = event.currentTarget
  await nextTick()
  const focused = document.activeElement
  if (
    group instanceof HTMLElement &&
    focused instanceof HTMLElement &&
    group.contains(focused) &&
    focused.getAttribute('role') === 'radio'
  )
    focused.click()
}
</script>
<template>
  <RadioGroupRoot
    v-bind="forwarded"
    v-slot="scope"
    :class="radioGroup({ orientation, class: normalizeClass(props.class) })"
    @keydown="selectFocusedRadio"
    ><slot v-bind="scope"
  /></RadioGroupRoot>
</template>
