<script lang="ts">
import type { ConfigProviderProps, ToastProviderProps, TooltipProviderProps } from 'reka-ui'
import type { AccentName, FlavorName } from '../types'

export interface SbProviderProps {
  /** Scope a flavor to this subtree (sets `data-flavor` + `data-theme` on a wrapper). */
  flavor?: FlavorName
  /** Scope an accent to this subtree (sets `data-accent` on a wrapper). */
  accent?: AccentName
  /** Reading direction inherited by every Reka primitive. @default 'ltr' */
  dir?: ConfigProviderProps['dir']
  /** Locale inherited by every Reka primitive. @default 'en' */
  locale?: string
  /** Global teleport target for portalled primitives (dialogs, popovers, toasts). */
  teleportTo?: ConfigProviderProps['teleportTo']
  /** Tooltip open delay in ms. @default 300 */
  tooltipDelay?: number
  /** Time window to open another tooltip without delay, in ms. @default 200 */
  tooltipSkipDelay?: number
  /** Toast visible duration in ms. @default 5000 */
  toastDuration?: number
  /** Pointer swipe direction that dismisses a toast. @default 'right' */
  toastSwipeDirection?: ToastProviderProps['swipeDirection']
  /** Screen-reader label for toasts. @default 'Notification' */
  toastLabel?: string
  /** Maximum number of toasts visible at once. */
  toastLimit?: number
  /** Settings forwarded to Reka TooltipProvider as-is (advanced). */
  tooltip?: Omit<TooltipProviderProps, 'delayDuration' | 'skipDelayDuration'>
}
</script>

<script setup lang="ts">
import { computed, useId } from 'vue'
import { ConfigProvider, ToastProvider, TooltipProvider } from 'reka-ui'
import { isDarkFlavor } from './flavors'

const props = withDefaults(defineProps<SbProviderProps>(), {
  dir: 'ltr',
  locale: 'en',
  tooltipDelay: 300,
  tooltipSkipDelay: 200,
  toastDuration: 5000,
  toastSwipeDirection: 'right',
  toastLabel: 'Notification',
})

defineSlots<{ default(): unknown }>()

const scoped = computed(() => props.flavor !== undefined || props.accent !== undefined)
const scopeAttrs = computed(() => ({
  'data-flavor': props.flavor,
  'data-theme':
    props.flavor === undefined ? undefined : isDarkFlavor(props.flavor) ? 'dark' : 'light',
  'data-accent': props.accent,
  dir: props.dir === 'rtl' ? 'rtl' : undefined,
  style:
    props.flavor === undefined
      ? undefined
      : { colorScheme: isDarkFlavor(props.flavor) ? 'dark' : 'light' },
}))
</script>

<template>
  <ConfigProvider :dir="dir" :locale="locale" :teleport-to="teleportTo" :use-id="useId">
    <TooltipProvider
      v-bind="tooltip"
      :delay-duration="tooltipDelay"
      :skip-delay-duration="tooltipSkipDelay"
    >
      <ToastProvider
        :duration="toastDuration"
        :swipe-direction="toastSwipeDirection"
        :label="toastLabel"
        :limit="toastLimit"
      >
        <div v-if="scoped" v-bind="scopeAttrs" class="contents"><slot /></div>
        <slot v-else />
      </ToastProvider>
    </TooltipProvider>
  </ConfigProvider>
</template>
