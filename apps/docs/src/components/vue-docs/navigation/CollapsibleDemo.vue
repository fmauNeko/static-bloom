<script setup lang="ts">
import { ref } from 'vue'
import {
  SbCollapsible,
  SbCollapsibleContent,
  SbCollapsibleTrigger,
  SbProvider,
} from '@static-bloom/vue'

const open = ref(false)
</script>

<template>
  <SbProvider>
    <SbCollapsible v-model:open="open" class="w-full max-w-lg">
      <SbCollapsibleTrigger>{{ open ? 'Hide' : 'Show' }} intercepted message</SbCollapsibleTrigger>
      <SbCollapsibleContent>
        <p class="px-3 py-4 text-fg-muted">
          The access terminal is behind the market stalls. Avoid the street cameras.
        </p>
      </SbCollapsibleContent>
    </SbCollapsible>
  </SbProvider>
</template>
