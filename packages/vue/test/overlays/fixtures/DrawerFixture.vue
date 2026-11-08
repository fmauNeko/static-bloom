<script setup lang="ts">
import { ref } from 'vue'
import {
  SbDrawer,
  SbDrawerClose,
  SbDrawerContent,
  SbDrawerDescription,
  SbDrawerFooter,
  SbDrawerHeader,
  SbDrawerTitle,
  SbDrawerTrigger,
  type SbDrawerProps,
} from '../../../src/components/overlays'

defineProps<{ swipeDirection?: SbDrawerProps['swipeDirection'] }>()

const open = ref(false)
</script>

<template>
  <SbDrawer v-model:open="open" :swipe-direction="swipeDirection">
    <SbDrawerTrigger>Open stash</SbDrawerTrigger>
    <SbDrawerContent>
      <SbDrawerHeader>
        <SbDrawerTitle>Stash</SbDrawerTitle>
        <SbDrawerDescription>12 of 40 slots used.</SbDrawerDescription>
      </SbDrawerHeader>
      <SbDrawerFooter>
        <SbDrawerClose>Done</SbDrawerClose>
      </SbDrawerFooter>
    </SbDrawerContent>
  </SbDrawer>
  <output aria-label="Drawer state">{{ open ? 'open' : 'closed' }}</output>
</template>
