<script setup lang="ts">
import { ref } from 'vue'
import { SbButton, SbList, SbProvider } from '@static-bloom/vue'
const ordered = ref(true)
const steps = ['Install @static-bloom/vue', 'Import the stylesheet', 'Wrap the app in SbProvider']
</script>

<template>
  <SbProvider>
    <div class="flex w-full flex-col gap-3">
      <SbList :ordered="ordered" :items="steps" data-demo-result />
      <SbList>
        <li>Slot content works too: <strong>bold</strong> and links stay inline.</li>
      </SbList>
      <SbButton
        size="sm"
        variant="outline"
        intent="neutral"
        class="self-start"
        :aria-pressed="ordered"
        @click="ordered = !ordered"
        >Numbered</SbButton
      >
    </div>
  </SbProvider>
</template>
