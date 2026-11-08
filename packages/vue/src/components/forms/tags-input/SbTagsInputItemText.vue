<script lang="ts">
import type { TagsInputItemTextProps } from 'reka-ui'
import { normalizeClass, type HTMLAttributes } from 'vue'
export interface SbTagsInputItemTextProps extends TagsInputItemTextProps {
  readonly class?: HTMLAttributes['class']
}
</script>
<script setup lang="ts">
import { TagsInputItemText, useForwardProps } from 'reka-ui'
import { reactiveOmit } from '@vueuse/core'
import { tagsInput } from '../../../theme/tags-input'
const props = defineProps<SbTagsInputItemTextProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
</script>
<template>
  <TagsInputItemText
    v-bind="forwarded"
    :class="tagsInput().text({ class: normalizeClass(props.class) })"
    ><slot v-if="$slots['default']"
  /></TagsInputItemText>
</template>
