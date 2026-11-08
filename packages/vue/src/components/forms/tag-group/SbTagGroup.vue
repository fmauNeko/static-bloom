<script lang="ts">
import type { TagGroupRootProps } from 'reka-ui'
import { normalizeClass, type HTMLAttributes } from 'vue'
export interface SbTagGroupProps extends TagGroupRootProps {
  readonly class?: HTMLAttributes['class']
}
</script>
<script setup lang="ts">
import { getCurrentInstance } from 'vue'
import { TagGroupRoot, useForwardPropsEmits, type TagGroupRootEmits } from 'reka-ui'
import { reactiveOmit } from '@vueuse/core'
import { tagGroup } from '../../../theme/tag-group'
const props = defineProps<SbTagGroupProps>()
const emit = defineEmits<TagGroupRootEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class'), emit)
const instance = getCurrentInstance()
</script>
<template>
  <TagGroupRoot
    v-bind="forwarded"
    v-slot="scope"
    :on-remove="instance?.vnode.props?.['onRemove'] ? forwarded.onRemove : undefined"
    :class="tagGroup().root({ class: normalizeClass(props.class) })"
    ><slot v-bind="scope"
  /></TagGroupRoot>
</template>
