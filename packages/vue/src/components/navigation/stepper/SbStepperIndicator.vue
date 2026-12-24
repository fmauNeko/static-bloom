<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  StepperIndicator,
  useForwardProps,
  useForwardExpose,
  type StepperIndicatorProps,
} from 'reka-ui'
import { Check } from '@lucide/vue'
import { cn } from '../../../utils'
import { stepper } from '../../../theme/stepper'
export interface SbStepperIndicatorProps extends StepperIndicatorProps {
  class?: HTMLAttributes['class']
  /** Announced before the title of a completed step, where the number gives way to a check. */
  completedLabel?: string
}
const props = defineProps<SbStepperIndicatorProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class', 'completedLabel'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <StepperIndicator
    :ref="forwardRef"
    v-slot="slotProps"
    v-bind="forwarded"
    :class="cn(stepper().indicator(), props.class)"
    ><slot v-bind="slotProps"
      ><template v-if="completedLabel"
        ><span :class="stepper().step()">{{ slotProps.step }}</span
        ><Check aria-hidden="true" :class="stepper().done()" /><span
          :class="stepper().doneLabel()"
          >{{ completedLabel }}</span
        ></template
      ><template v-else>{{ slotProps.step }}</template></slot
    ></StepperIndicator
  >
</template>
