<script lang="ts">
import type { TagsInputClearProps } from 'reka-ui'
import { normalizeClass, type HTMLAttributes } from 'vue'
export interface SbTagsInputClearProps extends TagsInputClearProps {
  readonly class?: HTMLAttributes['class']
  readonly label?: string
}
</script>
<script setup lang="ts">
import { TagsInputClear, injectTagsInputRootContext, useForwardProps } from 'reka-ui'
import { reactiveOmit } from '@vueuse/core'
import { X } from '@lucide/vue'
import { tagsInput } from '../../../theme/tags-input'
const props = withDefaults(defineProps<SbTagsInputClearProps>(), { label: 'Clear tags' })
const forwarded = useForwardProps(reactiveOmit(props, 'class', 'label'))
const context = injectTagsInputRootContext()
</script>
<template>
  <TagsInputClear
    v-bind="forwarded"
    :disabled="context.disabled.value"
    :aria-label="label"
    :class="tagsInput().clear({ class: normalizeClass(props.class) })"
    ><slot><X aria-hidden="true" /></slot
  ></TagsInputClear>
</template>
