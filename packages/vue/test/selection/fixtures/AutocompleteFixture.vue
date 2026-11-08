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
  SbAutocompleteGroup,
  SbAutocompleteLabel,
  SbAutocompleteSeparator,
  SbAutocompleteEmpty,
} from '../../../src/components/selection'
const props = defineProps<{ disabled?: boolean }>()
const value = ref('')
</script>
<template>
  <main>
    <SbAutocomplete v-model="value" :disabled="props.disabled">
      <SbAutocompleteAnchor
        ><SbAutocompleteInput
          aria-label="Destination" /><SbAutocompleteCancel /><SbAutocompleteTrigger
      /></SbAutocompleteAnchor>
      <SbAutocompleteContent aria-label="Destinations">
        <SbAutocompleteGroup
          ><SbAutocompleteLabel>Districts</SbAutocompleteLabel>
          <SbAutocompleteItem value="Watson">Watson</SbAutocompleteItem>
          <SbAutocompleteItem value="Westbrook">Westbrook</SbAutocompleteItem>
        </SbAutocompleteGroup>
        <SbAutocompleteSeparator />
        <SbAutocompleteItem value="Badlands" disabled>Badlands</SbAutocompleteItem>
        <SbAutocompleteEmpty>No destinations found</SbAutocompleteEmpty>
      </SbAutocompleteContent>
    </SbAutocomplete>
    <output aria-label="Destination text">{{ value }}</output>
  </main>
</template>
