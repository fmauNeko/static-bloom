<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../utils'
import { progress } from '../../../theme/progress'
export interface SbMeterProps {
  readonly class?: HTMLAttributes['class']

  readonly label: string
  readonly value: number
  readonly min?: number
  readonly max?: number
  readonly low?: number
  readonly high?: number
  readonly optimum?: number
}
const props = withDefaults(defineProps<SbMeterProps>(), { min: 0, max: 100 })
</script>
<template>
  <meter
    :aria-label="label"
    :value="value"
    :min="min"
    :max="max"
    :low="low"
    :high="high"
    :optimum="optimum"
    :class="
      cn(
        progress({ size: 'lg' }).root(),
        'appearance-none [&::-webkit-meter-inner-element]:block',
        // Browsers paint the bar and the value with a gradient, which would cover the color.
        '[&::-webkit-meter-bar]:top-0 [&::-webkit-meter-bar]:h-full [&::-webkit-meter-bar]:border-0 [&::-webkit-meter-bar]:bg-panel-active [&::-webkit-meter-bar]:bg-none',
        '[&::-webkit-meter-optimum-value]:bg-primary [&::-webkit-meter-optimum-value]:bg-none',
        '[&::-webkit-meter-suboptimum-value]:bg-warning [&::-webkit-meter-suboptimum-value]:bg-none',
        '[&::-webkit-meter-even-less-good-value]:bg-danger [&::-webkit-meter-even-less-good-value]:bg-none',
        '[&:-moz-meter-optimum::-moz-meter-bar]:bg-primary [&:-moz-meter-optimum::-moz-meter-bar]:bg-none',
        '[&:-moz-meter-sub-optimum::-moz-meter-bar]:bg-warning [&:-moz-meter-sub-optimum::-moz-meter-bar]:bg-none',
        '[&:-moz-meter-sub-sub-optimum::-moz-meter-bar]:bg-danger [&:-moz-meter-sub-sub-optimum::-moz-meter-bar]:bg-none',
        props.class,
      )
    "
  />
</template>
