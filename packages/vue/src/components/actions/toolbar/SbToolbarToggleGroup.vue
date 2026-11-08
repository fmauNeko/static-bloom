<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { ToolbarToggleGroupProps } from 'reka-ui'
import type { ToggleVariants } from '../../../theme/toggle'

export interface SbToolbarToggleGroupProps extends ToolbarToggleGroupProps {
  readonly class?: HTMLAttributes['class']
  readonly variant?: ToggleVariants['variant']
  readonly size?: ToggleVariants['size']
}
</script>

<script setup lang="ts">
import { cn } from '../../../utils'
import { computed, provide } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { ToolbarToggleGroup, useForwardPropsEmits, type ToolbarToggleGroupEmits } from 'reka-ui'
import { toolbar } from '../../../theme/toolbar'
import { TOGGLE_GROUP_STYLE, type ToggleGroupStyle } from '../toggle/context'

const props = defineProps<SbToolbarToggleGroupProps>()
const emits = defineEmits<ToolbarToggleGroupEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class', 'variant', 'size'), emits)
provide<ToggleGroupStyle>(TOGGLE_GROUP_STYLE, {
  variant: computed(() => props.variant ?? 'default'),
  size: computed(() => props.size ?? 'sm'),
})
const classes = computed(() => cn(toolbar().toggleGroup(), props.class))
</script>

<template>
  <ToolbarToggleGroup v-bind="forwarded" :class="classes"><slot /></ToolbarToggleGroup>
</template>
