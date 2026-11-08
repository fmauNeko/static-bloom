<script lang="ts">
import type { TagGroupItemProps } from 'reka-ui'
import { normalizeClass, type HTMLAttributes } from 'vue'
export interface SbTagGroupItemProps extends TagGroupItemProps {
  readonly class?: HTMLAttributes['class']
}
</script>
<script setup lang="ts">
import { TagGroupItem, useForwardProps } from 'reka-ui'
import { reactiveOmit } from '@vueuse/core'
import { tagGroup } from '../../../theme/tag-group'
const props = defineProps<SbTagGroupItemProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
</script>
<template>
  <TagGroupItem
    v-bind="forwarded"
    v-slot="scope"
    :class="tagGroup().item({ class: normalizeClass(props.class) })"
    ><slot v-bind="scope"
  /></TagGroupItem>
</template>
