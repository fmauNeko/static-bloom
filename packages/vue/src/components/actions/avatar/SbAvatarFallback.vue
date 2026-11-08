<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { AvatarFallbackProps } from 'reka-ui'

export interface SbAvatarFallbackProps extends AvatarFallbackProps {
  readonly class?: HTMLAttributes['class']
}
</script>

<script setup lang="ts">
import { computed } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { AvatarFallback, useForwardProps } from 'reka-ui'
import { avatar } from '../../../theme/avatar'
import { cn } from '../../../utils'

const props = defineProps<SbAvatarFallbackProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const classes = computed(() => cn(avatar().fallback(), props.class))
</script>

<template>
  <AvatarFallback v-bind="forwarded" :class="classes"><slot /></AvatarFallback>
</template>
