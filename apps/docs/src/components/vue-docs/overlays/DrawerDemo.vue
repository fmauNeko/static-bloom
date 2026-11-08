<script setup lang="ts">
import {
  SbButton,
  SbDrawer,
  SbDrawerBody,
  SbDrawerClose,
  SbDrawerContent,
  SbDrawerDescription,
  SbDrawerFooter,
  SbDrawerHeader,
  SbDrawerTitle,
  SbDrawerTrigger,
  SbProvider,
} from '@static-bloom/vue'
</script>

<template>
  <SbProvider>
    <SbDrawer>
      <SbDrawerTrigger as-child>
        <SbButton variant="outline">Open stash</SbButton>
      </SbDrawerTrigger>
      <SbDrawerContent show-close>
        <SbDrawerHeader>
          <SbDrawerTitle>Stash</SbDrawerTitle>
          <SbDrawerDescription
            >12 of 40 slots used. Swipe down or press Escape to close.</SbDrawerDescription
          >
        </SbDrawerHeader>
        <SbDrawerBody>
          <p class="text-fg-muted">Medkits, spare ammunition and a sealed data shard.</p>
        </SbDrawerBody>
        <SbDrawerFooter>
          <SbDrawerClose as-child>
            <SbButton>Done</SbButton>
          </SbDrawerClose>
        </SbDrawerFooter>
      </SbDrawerContent>
    </SbDrawer>
  </SbProvider>
</template>
