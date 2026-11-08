<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { AvatarRootProps } from 'reka-ui'
import type { AvatarVariants } from '../../../theme/avatar'

export type SbAvatarStatus = 'online' | 'away' | 'busy' | 'offline'

export interface SbAvatarProps extends AvatarRootProps {
  readonly class?: HTMLAttributes['class']
  readonly size?: AvatarVariants['size']
  /** Rounded square instead of a circle. */
  readonly square?: boolean
  readonly status?: SbAvatarStatus
}
</script>

<script setup lang="ts">
import { computed, inject } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { AvatarRoot, useForwardProps } from 'reka-ui'
import { avatar } from '../../../theme/avatar'
import { cn } from '../../../utils'
import { AVATAR_GROUP_SIZE } from './context'

const props = defineProps<SbAvatarProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class', 'size', 'square', 'status'))
const groupSize = inject(AVATAR_GROUP_SIZE, null)
const ui = computed(() =>
  avatar({ size: props.size ?? groupSize?.value, square: props.square, statusTone: props.status }),
)
const statusText: Record<SbAvatarStatus, string> = {
  online: 'Online',
  away: 'Away',
  busy: 'Busy',
  offline: 'Offline',
}
</script>

<template>
  <AvatarRoot v-bind="forwarded" :class="cn(ui.root(), props.class)" data-slot="avatar">
    <slot />
    <template v-if="status">
      <span :class="ui.status()" :data-status="status" aria-hidden="true" />
      <span class="sr-only">{{ statusText[status] }}</span>
    </template>
  </AvatarRoot>
</template>
