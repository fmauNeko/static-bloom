<script lang="ts">
import type { TagGroupItemDeleteProps } from 'reka-ui'
import { normalizeClass, type HTMLAttributes } from 'vue'
export interface SbTagGroupItemDeleteProps extends TagGroupItemDeleteProps {
  readonly class?: HTMLAttributes['class']
  readonly label?: string
}
</script>
<script setup lang="ts">
import { TagGroupItemDelete, useForwardProps } from 'reka-ui'
import { reactiveOmit } from '@vueuse/core'
import { X } from '@lucide/vue'
import { tagGroup } from '../../../theme/tag-group'
const props = withDefaults(defineProps<SbTagGroupItemDeleteProps>(), { label: 'Remove' })
const forwarded = useForwardProps(reactiveOmit(props, 'class', 'label'))
</script>
<template>
  <TagGroupItemDelete
    v-bind="forwarded"
    :aria-label="label"
    :class="tagGroup().delete({ class: normalizeClass(props.class) })"
    ><slot><X aria-hidden="true" /></slot
  ></TagGroupItemDelete>
</template>
