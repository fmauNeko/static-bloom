<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { computed } from 'vue'
import {
  StepperRoot,
  useForwardPropsEmits,
  useForwardExpose,
  type StepperRootProps,
  type StepperRootEmits,
} from 'reka-ui'
import { cn } from '../../../utils'
import { intentVars } from '../../../theme/actions-shared'
import { stepper } from '../../../theme/stepper'
import type { Intent } from '../../../types'
import SbStepperItem from './SbStepperItem.vue'
import SbStepperTrigger from './SbStepperTrigger.vue'
import SbStepperIndicator from './SbStepperIndicator.vue'
import SbStepperTitle from './SbStepperTitle.vue'
import SbStepperDescription from './SbStepperDescription.vue'
import SbStepperSeparator from './SbStepperSeparator.vue'
export interface SbStepperEntry {
  readonly title: string
  readonly description?: string
  readonly disabled?: boolean
}
export interface SbStepperProps extends StepperRootProps {
  class?: HTMLAttributes['class']
  intent?: Intent
  /** Renders one step per entry; a string is a title without description. */
  items?: readonly (string | SbStepperEntry)[]
}
const props = withDefaults(defineProps<SbStepperProps>(), { intent: 'primary' })
const emits = defineEmits<StepperRootEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class', 'intent', 'items'), emits)
const { forwardRef } = useForwardExpose()
const entries = computed(() =>
  props.items?.map((entry): SbStepperEntry =>
    typeof entry === 'string' ? { title: entry } : entry,
  ),
)
</script>
<template>
  <StepperRoot
    :ref="forwardRef"
    v-slot="slotProps"
    v-bind="forwarded"
    :class="cn(stepper().root(), intentVars[intent], props.class)"
  >
    <template v-if="entries">
      <SbStepperItem
        v-for="(entry, index) in entries"
        :key="index"
        :step="index + 1"
        :disabled="entry.disabled"
      >
        <SbStepperTrigger
          ><SbStepperIndicator completed-label="Completed:" /><SbStepperTitle as="span">{{
            entry.title
          }}</SbStepperTitle></SbStepperTrigger
        >
        <SbStepperDescription v-if="entry.description">{{
          entry.description
        }}</SbStepperDescription>
        <SbStepperSeparator v-if="index < entries.length - 1" />
      </SbStepperItem>
    </template>
    <slot v-else v-bind="slotProps" />
  </StepperRoot>
</template>
