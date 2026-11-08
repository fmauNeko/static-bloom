<script setup lang="ts">
import { Radar } from '@lucide/vue'
import {
  SbButton,
  SbProvider,
  SbTooltip,
  SbTooltipContent,
  SbTooltipTrigger,
} from '@static-bloom/vue'
</script>

<template>
  <SbProvider>
    <div class="flex flex-wrap items-center gap-3">
      <SbTooltip>
        <SbTooltipTrigger as-child>
          <SbButton variant="outline" icon aria-label="Scan area">
            <Radar aria-hidden="true" />
          </SbButton>
        </SbTooltipTrigger>
        <SbTooltipContent>Scan area (Q)</SbTooltipContent>
      </SbTooltip>
      <SbTooltip>
        <SbTooltipTrigger as-child>
          <SbButton variant="ghost">Fast travel</SbButton>
        </SbTooltipTrigger>
        <SbTooltipContent side="bottom">Unlocks after the first job</SbTooltipContent>
      </SbTooltip>
    </div>
  </SbProvider>
</template>
