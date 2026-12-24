<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  TabsRoot,
  useForwardPropsEmits,
  useForwardExpose,
  type TabsRootProps,
  type TabsRootEmits,
} from 'reka-ui'
import { cn } from '../../../utils'
import { intentVars } from '../../../theme/actions-shared'
import { tabs, type TabsVariants } from '../../../theme/tabs'
import type { Intent, SbOption } from '../../../types'
import SbTabsList from './SbTabsList.vue'
import SbTabsTrigger from './SbTabsTrigger.vue'
import SbTabsContent from './SbTabsContent.vue'
import SbTabsIndicator from './SbTabsIndicator.vue'
export interface SbTabsProps extends TabsRootProps {
  class?: HTMLAttributes['class']
  variant?: TabsVariants['variant']
  size?: TabsVariants['size']
  stretch?: boolean
  intent?: Intent
  /** Renders one tab per option; each panel's content comes from the slot named after its value. */
  items?: readonly SbOption[]
  /** Accessible name of the generated tab list. */
  label?: string
}
const props = withDefaults(defineProps<SbTabsProps>(), {
  variant: 'underline',
  size: 'md',
  stretch: false,
  intent: 'primary',
})
const emits = defineEmits<TabsRootEmits>()
const forwarded = useForwardPropsEmits(
  reactiveOmit(props, 'class', 'variant', 'size', 'stretch', 'intent', 'items', 'label'),
  emits,
)
const { forwardRef } = useForwardExpose()
</script>
<template>
  <TabsRoot
    :ref="forwardRef"
    v-slot="slotProps"
    v-bind="forwarded"
    :default-value="defaultValue ?? items?.find((item) => !item.disabled)?.value"
    :data-variant="variant"
    :data-size="size"
    :data-stretch="stretch"
    :class="cn(tabs().root(), intentVars[intent], props.class)"
  >
    <template v-if="items">
      <SbTabsList :aria-label="label">
        <SbTabsTrigger
          v-for="item in items"
          :key="item.value"
          :value="item.value"
          :disabled="item.disabled"
          >{{ item.label }}</SbTabsTrigger
        >
        <SbTabsIndicator />
      </SbTabsList>
      <SbTabsContent v-for="item in items" :key="item.value" :value="item.value"
        ><slot :name="item.value" :item="item"
      /></SbTabsContent>
    </template>
    <slot v-else v-bind="slotProps" />
  </TabsRoot>
</template>
