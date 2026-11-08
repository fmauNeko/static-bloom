<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { ToolbarRootProps } from 'reka-ui'

export interface SbToolbarProps extends ToolbarRootProps {
  readonly class?: HTMLAttributes['class']
}
</script>

<script setup lang="ts">
import { cn } from '../../../utils'
import { computed } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { ToolbarRoot, useForwardProps } from 'reka-ui'
import { toolbar } from '../../../theme/toolbar'

const props = defineProps<SbToolbarProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const classes = computed(() => cn(toolbar({ orientation: props.orientation }).root(), props.class))
</script>

<template>
  <ToolbarRoot v-bind="forwarded" :class="classes"><slot /></ToolbarRoot>
</template>
