<script setup lang="ts">
import { ref } from 'vue'
import { SbCommandPalette, SbProvider, type SbCommand } from '@static-bloom/vue'

const commands: SbCommand[] = [
  { value: 'restart', label: 'Restart relay', keywords: ['reboot', 'reload'] },
  { value: 'drain', label: 'Drain sessions', keywords: ['maintenance'] },
  { value: 'rotate', label: 'Rotate keys', keywords: ['certificate', 'security'] },
  { value: 'export', label: 'Export topology', disabled: true },
]
const ran = ref('nothing yet')
</script>

<template>
  <SbProvider>
    <div class="flex flex-wrap items-center gap-4">
      <SbCommandPalette
        trigger-label="Run command"
        :commands="commands"
        @select="ran = commands.find((command) => command.value === $event)?.label ?? $event"
      />
      <output class="text-sm text-fg-muted">Ran: {{ ran }}</output>
    </div>
  </SbProvider>
</template>
