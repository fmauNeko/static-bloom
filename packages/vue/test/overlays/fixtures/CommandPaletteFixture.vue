<script setup lang="ts">
import { ref } from 'vue'
import { SbCommandPalette } from '../../../src/components/overlays'

const open = ref(false)
const selected = ref('none')
const commands = [
  { value: 'terminal', label: 'Open terminal', keywords: ['shell'] },
  { value: 'settings', label: 'Open settings', keywords: ['preferences'] },
  { value: 'sync', label: 'Sync mirrors', disabled: true },
]
</script>

<template>
  <SbCommandPalette
    v-model:open="open"
    trigger-label="Run command"
    :commands="commands"
    @select="selected = $event"
  />
  <output aria-label="Palette state">{{ open ? 'open' : 'closed' }}</output>
  <output aria-label="Command">{{ selected }}</output>
</template>
