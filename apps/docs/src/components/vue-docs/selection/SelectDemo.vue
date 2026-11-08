<script setup lang="ts">
import { ref, useId } from 'vue'
import {
  SbLabel,
  SbProvider,
  SbSelect,
  SbSelectTrigger,
  SbSelectValue,
  SbSelectContent,
  SbSelectGroup,
  SbSelectLabel,
  SbSelectItem,
  SbSelectSeparator,
} from '@static-bloom/vue'
const district = ref('Harbor')
const id = useId()
</script>

<template>
  <SbProvider>
    <div class="w-full max-w-sm space-y-2">
      <SbLabel :for="id">Spawn district</SbLabel>
      <SbSelect v-model="district">
        <SbSelectTrigger :id="id"
          ><SbSelectValue placeholder="Choose a district"
        /></SbSelectTrigger>
        <SbSelectContent aria-label="Spawn districts">
          <SbSelectGroup>
            <SbSelectLabel>City</SbSelectLabel>
            <SbSelectItem value="Harbor">Harbor</SbSelectItem>
            <SbSelectItem value="Old quarter">Old quarter</SbSelectItem>
            <SbSelectItem value="Restricted" disabled>Restricted</SbSelectItem>
          </SbSelectGroup>
          <SbSelectSeparator />
          <SbSelectItem value="North depot">North depot</SbSelectItem>
        </SbSelectContent>
      </SbSelect>
      <p class="text-sm text-fg-muted">Spawn: {{ district }}</p>
    </div>
  </SbProvider>
</template>
