<script setup lang="ts">
import { computed, ref } from 'vue'
import { SbButton, SbProvider, cn, tv } from '@static-bloom/vue'

// A recipe for a project-level component, built with the package's configured `tv`.
const statusChip = tv({
  base: 'inline-flex items-center gap-2 rounded-md border px-3 py-1 text-sm',
  variants: {
    status: {
      idle: 'border-line text-fg-muted',
      active: 'border-success text-success',
      wanted: 'border-danger text-danger',
    },
  },
  defaultVariants: { status: 'idle' },
})

const statuses = ['idle', 'active', 'wanted'] as const
const status = ref<(typeof statuses)[number]>('active')
// `cn` lets a caller's class win over the recipe: `rounded-full` replaces `rounded-md`.
const chipClass = computed(() => cn(statusChip({ status: status.value }), 'rounded-full'))
</script>

<template>
  <SbProvider>
    <div class="flex flex-wrap items-center gap-3">
      <span :class="chipClass">Crew status: {{ status }}</span>
      <SbButton
        v-for="item in statuses"
        :key="item"
        size="sm"
        :variant="status === item ? 'solid' : 'outline'"
        :aria-pressed="status === item"
        @click="status = item"
      >
        {{ item }}
      </SbButton>
    </div>
  </SbProvider>
</template>
