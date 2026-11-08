<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { ProgressRootProps } from 'reka-ui'
import type { ProgressVariants } from '../../../theme/progress'

export interface SbProgressProps extends ProgressRootProps {
  readonly class?: HTMLAttributes['class']
  readonly intent?: ProgressVariants['intent']
  readonly size?: ProgressVariants['size']
  /** Bloom around the track. */
  readonly glow?: boolean
  /** Accessible name when there is no visible label. */
  readonly label?: string
}
</script>

<script setup lang="ts">
import { computed } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  ProgressIndicator,
  ProgressRoot,
  useForwardPropsEmits,
  type ProgressRootEmits,
} from 'reka-ui'
import { progress } from '../../../theme/progress'
import { cn } from '../../../utils'

const props = defineProps<SbProgressProps>()
const emits = defineEmits<ProgressRootEmits>()
const forwarded = useForwardPropsEmits(
  reactiveOmit(props, 'class', 'intent', 'size', 'glow', 'label'),
  emits,
)
const isIndeterminate = computed(() => props.modelValue === null || props.modelValue === undefined)
const ui = computed(() =>
  progress({
    intent: props.intent,
    size: props.size,
    glow: props.glow,
    indeterminate: isIndeterminate.value,
  }),
)
const max = computed(() => props.max ?? 100)
</script>

<template>
  <ProgressRoot v-bind="forwarded" :aria-label="label" :class="cn(ui.root(), props.class)">
    <ProgressIndicator
      :class="ui.indicator()"
      :style="
        isIndeterminate
          ? undefined
          : { transform: `translateX(-${100 - (100 * (modelValue ?? 0)) / max}%)` }
      "
    />
  </ProgressRoot>
</template>
