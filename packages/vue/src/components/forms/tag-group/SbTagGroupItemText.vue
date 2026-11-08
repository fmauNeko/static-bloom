<script lang="ts">
import type { TagGroupItemTextProps } from 'reka-ui'
import { normalizeClass, type HTMLAttributes } from 'vue'
export interface SbTagGroupItemTextProps extends TagGroupItemTextProps {
  readonly class?: HTMLAttributes['class']
}
</script>
<script setup lang="ts">
import { TagGroupItemText, useForwardProps } from 'reka-ui'
import { reactiveOmit } from '@vueuse/core'
import { tagGroup } from '../../../theme/tag-group'
const props = defineProps<SbTagGroupItemTextProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
</script>
<template>
  <TagGroupItemText
    v-bind="forwarded"
    :class="tagGroup().text({ class: normalizeClass(props.class) })"
    ><slot
  /></TagGroupItemText>
</template>
