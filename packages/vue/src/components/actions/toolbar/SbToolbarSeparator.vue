<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { ToolbarSeparatorProps } from 'reka-ui'

export interface SbToolbarSeparatorProps extends ToolbarSeparatorProps {
  readonly class?: HTMLAttributes['class']
}
</script>

<script setup lang="ts">
import { cn } from '../../../utils'
import { computed } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { ToolbarSeparator, injectToolbarRootContext, useForwardProps } from 'reka-ui'
import { toolbar } from '../../../theme/toolbar'

const props = defineProps<SbToolbarSeparatorProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const root = injectToolbarRootContext()
const classes = computed(() =>
  cn(
    toolbar({
      divider: root.orientation.value === 'vertical' ? 'horizontal' : 'vertical',
    }).separator(),
    props.class,
  ),
)
</script>

<template>
  <ToolbarSeparator v-bind="forwarded" :class="classes" />
</template>
