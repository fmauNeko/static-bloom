<script setup lang="ts">
import { computed, onBeforeUnmount, type Component, type HTMLAttributes } from 'vue'
import { CircleAlert, CircleCheck, Info, TriangleAlert } from '@lucide/vue'
import { ToastPortal, ToastViewport } from 'reka-ui'
import { toast, type ToastVariants } from '../../../theme/toast'
import { cn } from '../../../utils'
import SbToast from './SbToast.vue'
import SbToastAction from './SbToastAction.vue'
import SbToastClose from './SbToastClose.vue'
import SbToastDescription from './SbToastDescription.vue'
import SbToastTitle from './SbToastTitle.vue'
import { toastStore, type SbToastIntent } from './useToast'

export interface SbToasterProps {
  class?: HTMLAttributes['class']
  /** Screen corner or edge the stack docks to. @default 'bottom-right' */
  position?: ToastVariants['position']
  /** @default 'glass' */
  variant?: ToastVariants['variant']
  /** Accessible name of the region; `{hotkey}` is replaced by the focus shortcut. @default 'Notifications ({hotkey})' */
  label?: string
  /** Accessible name of every close button. @default 'Dismiss notification' */
  closeLabel?: string
}

const props = withDefaults(defineProps<SbToasterProps>(), {
  position: 'bottom-right',
  variant: 'glass',
  label: 'Notifications ({hotkey})',
  closeLabel: 'Dismiss notification',
})

/** Intent icons for the states that carry meaning; other intents show only the accent bar. */
const intentIcons: Partial<Record<SbToastIntent, Component>> = {
  info: Info,
  success: CircleCheck,
  warning: TriangleAlert,
  danger: CircleAlert,
}

const ui = computed(() => toast({ position: props.position }))
const items = toastStore.items

/** Warnings and errors interrupt screen readers; everything else waits its turn. */
function announceType(intent: SbToastIntent | undefined): 'foreground' | 'background' {
  return intent === 'danger' || intent === 'warning' ? 'foreground' : 'background'
}

toastStore.attach()
onBeforeUnmount(() => toastStore.detach())
</script>

<template>
  <SbToast
    v-for="item in items"
    :key="item.id"
    :open="item.open"
    :intent="item.intent"
    :variant="variant"
    :type="announceType(item.intent)"
    :duration="item.duration"
    @update:open="toastStore.setOpen(item.id, $event)"
  >
    <component
      :is="item.icon ?? intentIcons[item.intent ?? 'primary']"
      v-if="item.icon ?? intentIcons[item.intent ?? 'primary']"
      :class="toast({ intent: item.intent }).icon()"
      aria-hidden="true"
    />
    <div :class="toast().content()">
      <SbToastTitle>{{ item.title }}</SbToastTitle>
      <SbToastDescription v-if="item.description">{{ item.description }}</SbToastDescription>
    </div>
    <SbToastAction v-if="item.action" :alt-text="item.action.label" @click="item.action.onClick()">
      {{ item.action.label }}
    </SbToastAction>
    <SbToastClose :label="closeLabel" />
  </SbToast>
  <ToastPortal>
    <ToastViewport
      :label="label"
      :data-position="position"
      :class="cn(ui.viewport(), props.class)"
    />
  </ToastPortal>
</template>
