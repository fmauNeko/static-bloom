<script setup lang="ts">
import {
  SbHoverCard,
  SbHoverCardContent,
  SbHoverCardTrigger,
} from '../../../src/components/overlays'
</script>

<template>
  <div style="padding: 40px">
    <SbHoverCard :open-delay="0" :close-delay="0">
      <SbHoverCardTrigger href="#mantis-blades">Mantis blades</SbHoverCardTrigger>
      <SbHoverCardContent>Arm cyberware, tier 5, 3200 eddies.</SbHoverCardContent>
    </SbHoverCard>
    <p style="margin-top: 240px">Away from the card</p>
  </div>
</template>
