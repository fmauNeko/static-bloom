<script lang="ts">
import type { TagsInputItemProps } from 'reka-ui'
import { normalizeClass, type HTMLAttributes } from 'vue'
export interface SbTagsInputItemProps extends TagsInputItemProps {
  readonly class?: HTMLAttributes['class']
}
</script>
<script setup lang="ts">
import { TagsInputItem, useForwardProps } from 'reka-ui'
import { reactiveOmit } from '@vueuse/core'
import { tagsInput } from '../../../theme/tags-input'
const props = defineProps<SbTagsInputItemProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
</script>
<template>
  <TagsInputItem
    v-bind="forwarded"
    :class="tagsInput().item({ class: normalizeClass(props.class) })"
    ><slot
  /></TagsInputItem>
</template>
