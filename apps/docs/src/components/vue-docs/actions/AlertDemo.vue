<script setup lang="ts">
import { ref } from 'vue'
import { SbAlert, SbAlertTitle, SbAlertDescription, SbButton, SbProvider } from '@static-bloom/vue'
const visible = ref(true)
</script>

<template>
  <SbProvider>
    <SbAlert v-if="visible" dismissible class="w-full" @dismiss="visible = false">
      <SbAlertTitle>Dispatch connected</SbAlertTitle>
      <SbAlertDescription>New contracts will appear in the job board.</SbAlertDescription>
    </SbAlert>
    <SbButton v-else variant="outline" @click="visible = true">Restore notice</SbButton>
  </SbProvider>
</template>
