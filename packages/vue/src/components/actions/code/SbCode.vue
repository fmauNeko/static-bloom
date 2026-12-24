<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../utils'
import { card } from '../../../theme/card'
export interface SbCodeProps {
  readonly class?: HTMLAttributes['class']
  readonly block?: boolean
}
const props = defineProps<SbCodeProps>()
</script>
<template>
  <pre
    v-if="block"
    :class="
      cn(
        card().root(),
        'sb-pre block overflow-auto bg-canvas-sunken p-4 shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
        props.class,
      )
    "
    tabindex="0"
  ><code class="font-mono text-sm"><slot /></code></pre>
  <code
    v-else
    :class="
      cn(
        'sb-code sb-code-wrap rounded-sm border border-line bg-panel px-1 font-mono text-sm text-fg break-words',
        props.class,
      )
    "
    ><slot
  /></code>
</template>
