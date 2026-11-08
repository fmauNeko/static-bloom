<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { AspectRatioProps } from 'reka-ui'

export interface SbAspectRatioProps extends AspectRatioProps {
  readonly class?: HTMLAttributes['class']
}
</script>

<script setup lang="ts">
import { cn } from '../../../utils'
import { computed } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { AspectRatio, useForwardProps } from 'reka-ui'
import { aspectRatio } from '../../../theme/aspect-ratio'

const props = defineProps<SbAspectRatioProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const classes = computed(() => cn(aspectRatio(), props.class))
</script>

<template>
  <AspectRatio v-bind="forwarded" :class="classes"><slot /></AspectRatio>
</template>
