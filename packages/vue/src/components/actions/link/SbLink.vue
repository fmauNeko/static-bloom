<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { PrimitiveProps } from 'reka-ui'
import type { LinkVariants } from '../../../theme/link'

export interface SbLinkProps extends PrimitiveProps {
  readonly class?: HTMLAttributes['class']
  readonly variant?: LinkVariants['variant']
  readonly href?: string
  /** Opens in a new tab: adds the arrow icon, `target="_blank"` and `rel="noopener noreferrer"`. */
  readonly external?: boolean
  readonly disabled?: boolean
  /** Screen reader hint appended to external links. */
  readonly externalLabel?: string
}
</script>

<script setup lang="ts">
import { cn } from '../../../utils'
import { computed } from 'vue'
import { ArrowUpRight } from '@lucide/vue'
import { Primitive } from 'reka-ui'
import { link } from '../../../theme/link'

const props = withDefaults(defineProps<SbLinkProps>(), {
  as: 'a',
  externalLabel: '(opens in a new tab)',
})
const classes = computed(() => cn(link({ variant: props.variant }), props.class))
</script>

<template>
  <Primitive
    :as="as"
    :as-child="asChild"
    :href="disabled ? undefined : href"
    :target="external ? '_blank' : undefined"
    :rel="external ? 'noopener noreferrer' : undefined"
    :aria-disabled="disabled ? 'true' : undefined"
    :class="classes"
  >
    <slot />
    <template v-if="external && !asChild">
      <ArrowUpRight class="ms-0.5 inline-block size-[0.875em] align-[-0.1em]" aria-hidden="true" />
      <span class="sr-only">{{ externalLabel }}</span>
    </template>
  </Primitive>
</template>
