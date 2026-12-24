<script setup lang="ts">
import { ref } from 'vue'
import { SbButton, SbEmpty, SbList, SbProvider } from '@static-bloom/vue'
const keys = ref<string[]>([])
</script>

<template>
  <SbProvider>
    <div class="flex w-full flex-col gap-3">
      <SbEmpty
        v-if="keys.length === 0"
        title="No API keys"
        description="Create a key to let services call the relay."
      >
        <SbButton size="sm" @click="keys.push('sb_live_01')">Create key</SbButton>
      </SbEmpty>
      <template v-else>
        <SbList :items="keys" data-demo-result />
        <SbButton size="sm" variant="ghost" intent="neutral" class="self-start" @click="keys = []"
          >Revoke all</SbButton
        >
      </template>
    </div>
  </SbProvider>
</template>
