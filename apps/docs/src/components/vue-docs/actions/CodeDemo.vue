<script setup lang="ts">
import { ref } from 'vue'
import { SbButton, SbCode, SbProvider } from '@static-bloom/vue'
const format = ref<'env' | 'json'>('env')
const samples = {
  env: 'RELAY_REGION=eu-west\nRELAY_TIMEOUT=5000\nRELAY_TLS=strict',
  json: '{\n  "region": "eu-west",\n  "timeout": 5000,\n  "tls": "strict"\n}',
} as const
</script>

<template>
  <SbProvider>
    <div class="flex w-full flex-col gap-3">
      <p class="m-0 text-sm text-fg-muted">
        Set <SbCode>RELAY_REGION</SbCode> before running <SbCode>pnpm deploy</SbCode>.
      </p>
      <SbCode block data-demo-result>{{ samples[format] }}</SbCode>
      <SbButton
        size="sm"
        variant="outline"
        intent="neutral"
        class="self-start"
        @click="format = format === 'env' ? 'json' : 'env'"
        >Show as {{ format === 'env' ? 'JSON' : '.env' }}</SbButton
      >
    </div>
  </SbProvider>
</template>
