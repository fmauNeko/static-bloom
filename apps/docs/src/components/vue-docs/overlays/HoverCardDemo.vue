<script setup lang="ts">
import { SbHoverCard, SbHoverCardContent, SbHoverCardTrigger, SbProvider } from '@static-bloom/vue'
</script>

<template>
  <SbProvider>
    <p class="text-sm text-fg-muted">
      Equipped:
      <SbHoverCard>
        <SbHoverCardTrigger href="#sbhovercard" class="text-primary underline underline-offset-4"
          >Thermal katana</SbHoverCardTrigger
        >
        <SbHoverCardContent arrow class="grid gap-1">
          <p class="font-display font-semibold text-fg">Thermal katana</p>
          <p class="text-sm text-fg-muted">
            Melee, tier 4. Burn damage on charged strikes. Value 2,600.
          </p>
        </SbHoverCardContent>
      </SbHoverCard>
    </p>
  </SbProvider>
</template>
