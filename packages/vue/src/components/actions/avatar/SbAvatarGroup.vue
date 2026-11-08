<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { AvatarVariants } from '../../../theme/avatar'

export interface SbAvatarGroupProps {
  readonly class?: HTMLAttributes['class']
  readonly size?: AvatarVariants['size']
  /** Maximum avatars shown before the `+N` overflow avatar. */
  readonly max?: number
  /** Accessible name of the group. */
  readonly label?: string
}
</script>

<script setup lang="ts">
import { Comment, Fragment, computed, provide, useSlots, type VNode } from 'vue'
import { avatar } from '../../../theme/avatar'
import { cn } from '../../../utils'
import SbAvatar from './SbAvatar.vue'
import SbAvatarFallback from './SbAvatarFallback.vue'
import { AVATAR_GROUP_SIZE } from './context'

const props = defineProps<SbAvatarGroupProps>()
const slots = useSlots()
const size = computed(() => props.size)
provide(AVATAR_GROUP_SIZE, size)
const ui = computed(() => avatar({ size: props.size }))

function flatten(nodes: readonly VNode[]): VNode[] {
  return nodes.flatMap((node) => {
    if (node.type === Comment) return []
    if (node.type === Fragment && Array.isArray(node.children))
      return flatten(
        node.children.filter(
          (child): child is VNode => typeof child === 'object' && child !== null,
        ),
      )
    return [node]
  })
}
const children = computed(() => flatten(slots['default']?.() ?? []))
const visible = computed(() =>
  props.max !== undefined && children.value.length > props.max
    ? children.value.slice(0, props.max)
    : children.value,
)
const overflow = computed(() => children.value.length - visible.value.length)
</script>

<template>
  <div
    role="group"
    :aria-label="label"
    :class="cn(ui.group(), props.class)"
    data-slot="avatar-group"
  >
    <component :is="node" v-for="(node, index) in visible" :key="index" />
    <SbAvatar v-if="overflow > 0" :class="ui.count()">
      <SbAvatarFallback class="bg-none"
        >+{{ overflow }}<span class="sr-only"> more</span></SbAvatarFallback
      >
    </SbAvatar>
  </div>
</template>
