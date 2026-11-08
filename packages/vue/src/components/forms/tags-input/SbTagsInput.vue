<script lang="ts">
import type { TagsInputRootProps } from 'reka-ui'
import { normalizeClass, type HTMLAttributes } from 'vue'
import type { TagsInputVariants } from '../../../theme/tags-input'
export interface SbTagsInputProps<
  T extends string | number | bigint | Record<string, unknown> = string,
> extends TagsInputRootProps<T> {
  readonly class?: HTMLAttributes['class']
  readonly size?: TagsInputVariants['size']
}
</script>
<script
  setup
  lang="ts"
  generic="T extends string | number | bigint | Record<string, unknown> = string"
>
import { TagsInputRoot, useForwardPropsEmits, type TagsInputRootEmits } from 'reka-ui'
import { reactiveOmit } from '@vueuse/core'
import { tagsInput } from '../../../theme/tags-input'
const props = defineProps<SbTagsInputProps<T>>()
const emit = defineEmits<TagsInputRootEmits<T>>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class', 'size'), emit)
</script>
<template>
  <TagsInputRoot
    v-bind="forwarded"
    v-slot="scope"
    :class="tagsInput({ size }).root({ class: normalizeClass(props.class) })"
    ><slot v-bind="scope"
  /></TagsInputRoot>
</template>
