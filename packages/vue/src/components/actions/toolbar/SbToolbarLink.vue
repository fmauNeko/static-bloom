<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { ToolbarLinkProps } from 'reka-ui'

export interface SbToolbarLinkProps extends ToolbarLinkProps {
  readonly class?: HTMLAttributes['class']
}
</script>

<script setup lang="ts">
import { cn } from '../../../utils'
import { computed } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { ToolbarLink, useForwardProps } from 'reka-ui'
import { toolbar } from '../../../theme/toolbar'

const props = defineProps<SbToolbarLinkProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const classes = computed(() => cn(toolbar().link(), props.class))
</script>

<template>
  <ToolbarLink v-bind="forwarded" :class="classes"><slot /></ToolbarLink>
</template>
