<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { RatingRootProps } from 'reka-ui'
import type { RatingVariants } from '../../../theme/rating'

export interface SbRatingProps extends Omit<RatingRootProps, 'as' | 'asChild'> {
  readonly class?: HTMLAttributes['class']
  readonly size?: RatingVariants['size']
  /** Display-only mode: a single `role="img"` element, fractional values allowed. */
  readonly readonly?: boolean
  /** Accessible name of the rating. */
  readonly label?: string
}
</script>

<script setup lang="ts">
import { computed } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { Star } from '@lucide/vue'
import {
  RatingItem,
  RatingItemIndicator,
  RatingRoot,
  useForwardPropsEmits,
  type RatingRootEmits,
} from 'reka-ui'
import { rating } from '../../../theme/rating'
import { cn } from '../../../utils'

const props = withDefaults(defineProps<SbRatingProps>(), { length: 5, step: 1 })
const emits = defineEmits<RatingRootEmits>()
const forwarded = useForwardPropsEmits(
  reactiveOmit(props, 'class', 'size', 'readonly', 'label'),
  emits,
)
const ui = computed(() => rating({ size: props.size, interactive: !props.readonly }))
const value = computed(() => props.modelValue ?? props.defaultValue ?? 0)
const items = computed(() => Array.from({ length: props.length }, (_, index) => index + 1))
const fillPercent = (item: number) =>
  Math.round(Math.min(1, Math.max(0, value.value - (item - 1))) * 100)
const starName = (step: number) => `${step} ${step === 1 ? 'star' : 'stars'}`
</script>

<template>
  <span
    v-if="readonly"
    role="img"
    :aria-label="`${label ? `${label}: ` : ''}${value} out of ${length} stars`"
    :class="cn(ui.root(), props.class)"
    data-slot="rating"
  >
    <span v-for="item in items" :key="item" :class="ui.star()" aria-hidden="true">
      <span :class="ui.base()"><Star /></span>
      <span :class="ui.fill()" :style="{ clipPath: `inset(0 ${100 - fillPercent(item)}% 0 0)` }"
        ><Star
      /></span>
    </span>
  </span>
  <RatingRoot
    v-else
    v-bind="forwarded"
    :aria-label="label ?? 'Rating'"
    :class="cn(ui.root(), props.class)"
    data-slot="rating"
  >
    <RatingItem v-for="item in items" :key="item" :item="item" as="span" :class="ui.item()">
      <template #default="{ steps }">
        <RatingItemIndicator
          v-for="step in steps"
          :key="step"
          :step="step"
          :class="ui.star()"
          :aria-label="starName(step)"
        >
          <Star aria-hidden="true" />
        </RatingItemIndicator>
      </template>
    </RatingItem>
  </RatingRoot>
</template>
