<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { PrimitiveProps } from 'reka-ui'
import type { ButtonVariants } from '../../../theme/button'

export interface SbButtonProps extends PrimitiveProps {
  readonly class?: HTMLAttributes['class']
  readonly variant?: ButtonVariants['variant']
  readonly intent?: ButtonVariants['intent']
  readonly size?: ButtonVariants['size']
  /** Square icon-only button (provide an aria-label). */
  readonly icon?: boolean
  readonly block?: boolean
  /** Sets aria-busy, disables the button and shows a centred spinner over the (kept) label. */
  readonly loading?: boolean
  readonly disabled?: boolean
  readonly type?: 'button' | 'submit' | 'reset'
}
</script>

<script setup lang="ts">
import { cn } from '../../../utils'
import { computed } from 'vue'
import { Primitive } from 'reka-ui'
import { button, buttonSpinner } from '../../../theme/button'
import { SbSpinner } from '../spinner'

const props = withDefaults(defineProps<SbButtonProps>(), { as: 'button', type: 'button' })
const isNative = computed(() => props.as === 'button')
const isDisabled = computed(() => props.disabled || props.loading)
const classes = computed(() =>
  cn(
    button({
      variant: props.variant,
      intent: props.intent,
      size: props.size,
      icon: props.icon,
      block: props.block,
    }),
    props.class,
  ),
)
</script>

<template>
  <Primitive
    :as="as"
    :as-child="asChild"
    :type="isNative ? type : undefined"
    :disabled="isNative && isDisabled ? true : undefined"
    :aria-disabled="!isNative && isDisabled ? true : undefined"
    :aria-busy="loading ? true : undefined"
    :data-disabled="isDisabled ? '' : undefined"
    :class="classes"
  >
    <slot v-if="asChild" />
    <template v-else>
      <span
        class="inline-flex items-center justify-center gap-[inherit]"
        :class="loading ? 'opacity-0' : undefined"
        ><slot
      /></span>
      <span v-if="loading" :class="buttonSpinner()"><SbSpinner decorative size="sm" /></span>
    </template>
  </Primitive>
</template>
