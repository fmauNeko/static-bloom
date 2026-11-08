<script setup lang="ts">
import { ref } from 'vue'
import { SbToaster, useToast, type SbToasterProps } from '../../../src/components/overlays'

defineProps<{ position?: SbToasterProps['position'] }>()

const { toast, dismiss, toasts } = useToast()
const undoCount = ref(0)
const firstId = ref<string>()

function save(title: string): void {
  const id = toast({ title, description: 'Stored in slot 3.', intent: 'success' })
  firstId.value ??= id
}

function dismissFirst(): void {
  if (firstId.value !== undefined) dismiss(firstId.value)
}
</script>

<template>
  <SbToaster :position="position" />
  <button type="button" @click="save('Loadout saved')">Save loadout</button>
  <button type="button" @click="save('Ammo restocked')">Restock</button>
  <button
    type="button"
    @click="
      toast({
        title: 'Connection lost',
        description: 'Reconnecting to the server.',
        intent: 'danger',
      })
    "
  >
    Disconnect
  </button>
  <button
    type="button"
    @click="toast({ title: 'Item sold', action: { label: 'Undo', onClick: () => undoCount++ } })"
  >
    Sell
  </button>
  <button type="button" @click="toast({ title: 'Quick ping', duration: 120 })">Ping</button>
  <button type="button" @click="dismissFirst">Dismiss first</button>
  <button type="button" @click="dismiss()">Dismiss all</button>
  <p data-testid="undo-count">{{ undoCount }}</p>
  <p data-testid="open-count">{{ toasts.filter((item) => item.open).length }}</p>
</template>
