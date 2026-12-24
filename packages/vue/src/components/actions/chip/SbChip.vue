<script setup lang="ts">
import { chipSlots } from '../../../theme/chip'
import { X } from '@lucide/vue'
import { SbBadge, type SbBadgeProps } from '../badge'
export interface SbChipProps extends Pick<SbBadgeProps, 'class' | 'intent' | 'size' | 'variant'> {
  readonly removeLabel?: string
  readonly disabled?: boolean
}
const props = defineProps<SbChipProps>()
defineEmits<{ remove: [] }>()
</script>
<template>
  <SbBadge
    :intent="intent"
    :variant="variant"
    :size="size"
    :class="[removeLabel && 'min-h-7 pe-0.5', props.class]"
  >
    <slot />
    <button
      v-if="removeLabel"
      type="button"
      :disabled="disabled"
      :aria-label="removeLabel"
      :class="chipSlots.close"
      @click="$emit('remove')"
    >
      <X aria-hidden="true" :class="chipSlots.closeIcon" />
    </button>
  </SbBadge>
</template>
