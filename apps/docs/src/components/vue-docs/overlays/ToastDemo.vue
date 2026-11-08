<script setup lang="ts">
import { ref } from 'vue'
import { SbButton, SbProvider, SbToaster, useToast } from '@static-bloom/vue'

const { toast, dismiss } = useToast()
const sold = ref(0)

function sell(): void {
  sold.value += 1
  toast({
    title: 'Item sold',
    description: 'Thermal katana for 2,600.',
    intent: 'success',
    action: { label: 'Undo', onClick: () => (sold.value -= 1) },
  })
}
</script>

<template>
  <SbProvider>
    <SbToaster />
    <div class="flex flex-wrap items-center gap-3">
      <SbButton @click="sell">Sell item</SbButton>
      <SbButton
        intent="warning"
        variant="outline"
        @click="
          toast({
            title: 'Heat rising',
            description: 'Two patrols are heading your way.',
            intent: 'warning',
          })
        "
      >
        Warn
      </SbButton>
      <SbButton variant="ghost" @click="dismiss()">Dismiss all</SbButton>
      <output class="text-sm text-fg-muted">{{ sold }} sold</output>
    </div>
  </SbProvider>
</template>
