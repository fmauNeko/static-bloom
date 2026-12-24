<script setup lang="ts">
import { computed, ref } from 'vue'
import { SbButton, SbProvider, SbStat } from '@static-bloom/vue'
const windows = [
  { label: '24 h', requests: '1.2M', errors: '0.04%', p95: '38 ms' },
  { label: '7 d', requests: '8.9M', errors: '0.11%', p95: '41 ms' },
] as const
const index = ref(0)
const current = computed(() => windows[index.value] ?? windows[0])
</script>

<template>
  <SbProvider>
    <div class="flex w-full flex-col gap-4">
      <div class="grid gap-4 sm:grid-cols-3" data-demo-result>
        <SbStat label="Requests" :value="current.requests" :detail="`last ${current.label}`" />
        <SbStat label="Error rate" :value="current.errors" detail="target below 0.5%" />
        <SbStat label="p95 latency" :value="current.p95" />
      </div>
      <SbButton
        size="sm"
        variant="outline"
        intent="neutral"
        class="self-start"
        @click="index = 1 - index"
        >Show {{ windows[1 - index]?.label }}</SbButton
      >
    </div>
  </SbProvider>
</template>
