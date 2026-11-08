<script setup lang="ts">
import { SbButton, SbProvider, SbToaster, useToast } from '@static-bloom/vue'

const { toast, dismiss, toasts } = useToast()
let count = 0

function notify(): void {
  count += 1
  toast({
    title: `Dispatch ${count}`,
    description: 'A new job is on the board.',
    intent: 'info',
    duration: 0,
  })
}
</script>

<template>
  <SbProvider>
    <SbToaster position="top-right" />
    <div class="grid gap-3">
      <div class="flex flex-wrap gap-2">
        <SbButton @click="notify">Queue a toast</SbButton>
        <SbButton variant="outline" :disabled="toasts.length === 0" @click="dismiss(toasts[0]?.id)"
          >Dismiss oldest</SbButton
        >
        <SbButton variant="ghost" :disabled="toasts.length === 0" @click="dismiss()"
          >Dismiss all</SbButton
        >
      </div>
      <ul class="m-0 grid list-none gap-1 p-0 text-sm text-fg-muted">
        <li v-for="item in toasts" :key="item.id">
          {{ item.id }}: {{ item.title }} ({{ item.open ? 'open' : 'closing' }})
        </li>
        <li v-if="toasts.length === 0">The queue is empty.</li>
      </ul>
    </div>
  </SbProvider>
</template>
