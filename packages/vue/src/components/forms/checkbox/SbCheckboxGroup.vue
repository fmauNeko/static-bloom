<script lang="ts">
import type { CheckboxGroupRootProps } from 'reka-ui'
import { normalizeClass, type HTMLAttributes } from 'vue'
export interface SbCheckboxGroupProps extends CheckboxGroupRootProps {
  readonly class?: HTMLAttributes['class']
}
</script>
<script setup lang="ts">
import { CheckboxGroupRoot, useForwardPropsEmits, type CheckboxGroupRootEmits } from 'reka-ui'
import { reactiveOmit } from '@vueuse/core'
import { checkboxGroup } from '../../../theme/checkbox'
const props = defineProps<SbCheckboxGroupProps>()
const emit = defineEmits<CheckboxGroupRootEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class'), emit)
</script>
<template>
  <CheckboxGroupRoot
    v-bind="forwarded"
    :class="checkboxGroup({ orientation, class: normalizeClass(props.class) })"
    ><slot
  /></CheckboxGroupRoot>
</template>
