<script lang="ts">
import type { TagsInputInputProps } from 'reka-ui'
import { normalizeClass, type HTMLAttributes } from 'vue'
export interface SbTagsInputInputProps extends TagsInputInputProps {
  readonly class?: HTMLAttributes['class']
}
</script>
<script setup lang="ts">
import { TagsInputInput, useForwardProps } from 'reka-ui'
import { reactiveOmit } from '@vueuse/core'
import { tagsInput } from '../../../theme/tags-input'
const props = defineProps<SbTagsInputInputProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
</script>
<template>
  <TagsInputInput
    v-bind="forwarded"
    :class="tagsInput().input({ class: normalizeClass(props.class) })"
    ><slot
  /></TagsInputInput>
</template>
