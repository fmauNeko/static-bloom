<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { ToggleGroupRootProps } from 'reka-ui'
import type { ToggleVariants } from '../../../theme/toggle'

export interface SbToggleGroupProps extends ToggleGroupRootProps {
  readonly class?: HTMLAttributes['class']
  readonly variant?: ToggleVariants['variant']
  readonly size?: ToggleVariants['size']
}
</script>

<script setup lang="ts">
import { cn } from '../../../utils'
import { computed, provide } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { ToggleGroupRoot, useForwardPropsEmits, type ToggleGroupRootEmits } from 'reka-ui'
import { toggleGroup } from '../../../theme/toggle'
import { TOGGLE_GROUP_STYLE, type ToggleGroupStyle } from './context'

const props = defineProps<SbToggleGroupProps>()
const emits = defineEmits<ToggleGroupRootEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class', 'variant', 'size'), emits)
provide<ToggleGroupStyle>(TOGGLE_GROUP_STYLE, {
  variant: computed(() => props.variant),
  size: computed(() => props.size),
})
const classes = computed(() => cn(toggleGroup({ orientation: props.orientation }), props.class))
</script>

<template>
  <ToggleGroupRoot v-bind="forwarded" :class="classes"><slot /></ToggleGroupRoot>
</template>
