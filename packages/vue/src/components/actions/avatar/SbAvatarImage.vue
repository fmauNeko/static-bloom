<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { AvatarImageProps } from 'reka-ui'

export interface SbAvatarImageProps extends AvatarImageProps {
  readonly class?: HTMLAttributes['class']
  readonly alt?: string
}
</script>

<script setup lang="ts">
import { computed } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { AvatarImage, useForwardProps } from 'reka-ui'
import { avatar } from '../../../theme/avatar'
import { cn } from '../../../utils'

const props = withDefaults(defineProps<SbAvatarImageProps>(), { alt: '' })
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const classes = computed(() => cn(avatar().image(), props.class))
</script>

<template>
  <AvatarImage v-bind="forwarded" :class="classes" />
</template>
