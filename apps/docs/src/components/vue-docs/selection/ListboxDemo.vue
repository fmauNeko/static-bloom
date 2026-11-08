<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  SbListbox,
  SbListboxFilter,
  SbListboxContent,
  SbListboxGroup,
  SbListboxGroupLabel,
  SbListboxItem,
  SbProvider,
} from '@static-bloom/vue'
const query = ref('')
const equipment = ['Radio', 'Toolkit', 'Medkit'] as const
const matches = computed(() =>
  equipment.filter((item) => item.toLowerCase().includes(query.value.toLowerCase())),
)
</script>

<template>
  <SbProvider>
    <SbListbox multiple :default-value="['Radio']" class="w-full max-w-sm">
      <SbListboxFilter
        v-model="query"
        aria-label="Filter equipment"
        placeholder="Filter equipment"
      />
      <SbListboxContent aria-label="Equipment">
        <SbListboxGroup>
          <SbListboxGroupLabel>Available</SbListboxGroupLabel>
          <SbListboxItem v-for="item in matches" :key="item" :value="item">{{
            item
          }}</SbListboxItem>
        </SbListboxGroup>
      </SbListboxContent>
      <p v-if="matches.length === 0" role="status" class="text-sm text-fg-muted">
        No matching equipment.
      </p>
    </SbListbox>
  </SbProvider>
</template>
