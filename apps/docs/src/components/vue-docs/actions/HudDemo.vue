<script setup lang="ts">
import { SbHudPanel, SbNeonText, SbProvider, SbStatBar } from '@static-bloom/vue'
</script>

<template>
  <SbProvider>
    <SbHudPanel title="Vehicle telemetry" title-as="p" status class="w-full max-w-sm">
      <div class="space-y-4">
        <SbNeonText intent="success">Engine online</SbNeonText>
        <SbStatBar label="Hull" :value="78" intent="success" />
        <SbStatBar
          label="Fuel"
          :value="42"
          intent="warning"
          :segments="20"
          value-text="42 percent fuel remaining"
        />
      </div>
    </SbHudPanel>
  </SbProvider>
</template>
