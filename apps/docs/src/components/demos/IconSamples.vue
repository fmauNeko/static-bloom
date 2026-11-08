<script setup lang="ts">
// Rendered on the server only: plain HTML, no hydration. Icons inherit size and color from the
// CSS component that contains them.
import { Crosshair, HeartPulse, MapIcon, Radio, Zap } from '@lucide/vue'
</script>

<template>
  <div class="flex flex-wrap items-center gap-4">
    <button type="button" class="sb-btn"><Zap />Overclock</button>
    <button type="button" class="sb-btn sb-btn-soft sb-btn-secondary"><Radio />Radio</button>
    <button
      type="button"
      class="sb-btn sb-btn-ghost sb-btn-neutral sb-btn-icon"
      aria-label="Open map"
    >
      <MapIcon />
    </button>
    <span class="sb-badge sb-badge-success"><HeartPulse />Stable</span>
    <span class="flex items-center gap-3 text-fg-muted">
      <Crosshair :size="16" />
      <Crosshair :size="20" />
      <Crosshair />
      <Crosshair :size="32" :stroke-width="1.5" />
    </span>
  </div>
</template>
