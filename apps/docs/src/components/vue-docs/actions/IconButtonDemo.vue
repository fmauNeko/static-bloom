<script setup lang="ts">
import { Minus, Plus, Power } from '@lucide/vue'
import { ref } from 'vue'
import { SbIconButton, SbProvider } from '@static-bloom/vue'
const nodes = ref(3)
</script>

<template>
  <SbProvider>
    <div class="flex flex-wrap items-center gap-3">
      <SbIconButton
        label="Remove node"
        variant="outline"
        intent="neutral"
        :disabled="nodes === 0"
        @click="nodes--"
        ><Minus aria-hidden="true"
      /></SbIconButton>
      <output class="min-w-20 text-center font-mono text-sm" aria-live="polite" data-demo-result
        >{{ nodes }} nodes</output
      >
      <SbIconButton label="Add node" @click="nodes++"><Plus aria-hidden="true" /></SbIconButton>
      <SbIconButton
        label="Reset node count"
        @click="nodes = 3"
        intent="danger"
        variant="soft"
        size="sm"
        ><Power aria-hidden="true"
      /></SbIconButton>
      <SbIconButton label="Restarting" loading variant="ghost"
        ><Power aria-hidden="true"
      /></SbIconButton>
    </div>
  </SbProvider>
</template>
