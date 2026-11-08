<script setup lang="ts">
import { ref } from 'vue'
import {
  SbProvider,
  SbTabs,
  SbTabsContent,
  SbTabsIndicator,
  SbTabsList,
  SbTabsTrigger,
} from '@static-bloom/vue'

const app = ref('messages')
</script>

<template>
  <SbProvider>
    <SbTabs v-model="app" class="w-full max-w-lg">
      <SbTabsList aria-label="Phone apps">
        <SbTabsTrigger value="messages">Messages</SbTabsTrigger>
        <SbTabsTrigger value="contacts">Contacts</SbTabsTrigger>
        <SbTabsTrigger value="wallet" disabled>Wallet</SbTabsTrigger>
        <SbTabsIndicator />
      </SbTabsList>
      <SbTabsContent value="messages">
        <p class="text-fg-muted">Dispatch: a new courier run is waiting at the harbor depot.</p>
      </SbTabsContent>
      <SbTabsContent value="contacts">
        <p class="text-fg-muted">Fixer, mechanic, medic, and two crew members.</p>
      </SbTabsContent>
    </SbTabs>
  </SbProvider>
</template>
