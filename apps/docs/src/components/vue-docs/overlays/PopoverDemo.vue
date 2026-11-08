<script setup lang="ts">
import {
  SbButton,
  SbPopover,
  SbPopoverClose,
  SbPopoverContent,
  SbPopoverTrigger,
  SbProvider,
} from '@static-bloom/vue'
</script>

<template>
  <SbProvider>
    <SbPopover>
      <SbPopoverTrigger as-child>
        <SbButton variant="outline">Route details</SbButton>
      </SbPopoverTrigger>
      <SbPopoverContent aria-label="Route details" arrow show-close class="grid gap-2">
        <p class="font-display font-semibold">Harbor loop</p>
        <p class="text-sm text-fg-muted">6.4 km, two checkpoints, est. 9 minutes.</p>
        <SbPopoverClose as-child>
          <SbButton size="sm">Set waypoint</SbButton>
        </SbPopoverClose>
      </SbPopoverContent>
    </SbPopover>
  </SbProvider>
</template>
