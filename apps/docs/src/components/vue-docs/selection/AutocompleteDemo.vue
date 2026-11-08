<script setup lang="ts">
import { ref } from 'vue'
import {
  SbAutocomplete,
  SbAutocompleteAnchor,
  SbAutocompleteInput,
  SbAutocompleteTrigger,
  SbAutocompleteCancel,
  SbAutocompleteContent,
  SbAutocompleteItem,
  SbAutocompleteEmpty,
  SbProvider,
} from '@static-bloom/vue'
const destination = ref('')
</script>

<template>
  <SbProvider>
    <div class="w-full max-w-sm space-y-2">
      <SbAutocomplete v-model="destination">
        <SbAutocompleteAnchor>
          <SbAutocompleteInput aria-label="Route destination" placeholder="Enter a destination" />
          <SbAutocompleteCancel label="Clear destination" /><SbAutocompleteTrigger
            label="Show destinations"
          />
        </SbAutocompleteAnchor>
        <SbAutocompleteContent aria-label="Destinations">
          <SbAutocompleteItem value="Harbor">Harbor</SbAutocompleteItem>
          <SbAutocompleteItem value="North depot">North depot</SbAutocompleteItem>
          <SbAutocompleteEmpty
            >No suggestions. You can keep your typed destination.</SbAutocompleteEmpty
          >
        </SbAutocompleteContent>
      </SbAutocomplete>
      <p class="text-sm text-fg-muted">Destination: {{ destination || 'Not set' }}</p>
    </div>
  </SbProvider>
</template>
