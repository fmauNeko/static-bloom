<script lang="ts">
import type { SwitchRootProps } from 'reka-ui'
import { normalizeClass, type HTMLAttributes } from 'vue'
import type { SwitchVariants } from '../../../theme/switch'
export interface SbSwitchProps extends SwitchRootProps {
  readonly class?: HTMLAttributes['class']
  readonly size?: SwitchVariants['size']
  readonly intent?: SwitchVariants['intent']
  readonly invalid?: boolean
}
</script>
<script setup lang="ts">
import { computed } from 'vue'
import { SwitchRoot, SwitchThumb, useForwardPropsEmits, type SwitchRootEmits } from 'reka-ui'
import { reactiveOmit } from '@vueuse/core'
import { switchTheme } from '../../../theme/switch'
const props = defineProps<SbSwitchProps>()
const emit = defineEmits<SwitchRootEmits>()
const forwarded = useForwardPropsEmits(
  reactiveOmit(props, 'class', 'size', 'intent', 'invalid'),
  emit,
)
const ui = computed(() => switchTheme({ size: props.size, intent: props.intent }))
</script>
<template>
  <SwitchRoot
    v-bind="forwarded"
    :aria-invalid="invalid || undefined"
    :class="ui.root({ class: normalizeClass(props.class) })"
    ><SwitchThumb :class="ui.thumb()"
  /></SwitchRoot>
</template>
