<script lang="ts">
import type { TagsInputItemDeleteProps } from 'reka-ui'
import { normalizeClass, type HTMLAttributes } from 'vue'
export interface SbTagsInputItemDeleteProps extends TagsInputItemDeleteProps {
  readonly class?: HTMLAttributes['class']
  /** Accessible name of the control. Defaults to "Remove" followed by the tag's text. */
  readonly label?: string
}
</script>
<script setup lang="ts">
import { computed } from 'vue'
import {
  TagsInputItemDelete,
  injectTagsInputRootContext,
  injectTagsInputItemContext,
  useForwardProps,
} from 'reka-ui'
import { reactiveOmit } from '@vueuse/core'
import { X } from '@lucide/vue'
import { tagsInput } from '../../../theme/tags-input'
const props = defineProps<SbTagsInputItemDeleteProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class', 'label'))
const context = injectTagsInputRootContext()
const item = injectTagsInputItemContext()
const name = computed(() => props.label ?? `Remove ${item.displayValue.value}`)
</script>
<template>
  <TagsInputItemDelete
    v-bind="forwarded"
    :disabled="context.disabled.value || item.disabled?.value"
    :aria-label="name"
    :class="tagsInput().delete({ class: normalizeClass(props.class) })"
    ><slot><X aria-hidden="true" /></slot
  ></TagsInputItemDelete>
</template>
