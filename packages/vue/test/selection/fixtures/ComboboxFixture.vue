<script setup lang="ts">
import { ref } from 'vue'
import type { AcceptableValue } from 'reka-ui'
import {
  SbCombobox,
  SbComboboxAnchor,
  SbComboboxInput,
  SbComboboxTrigger,
  SbComboboxCancel,
  SbComboboxContent,
  SbComboboxItem,
  SbComboboxGroup,
  SbComboboxLabel,
  SbComboboxSeparator,
  SbComboboxEmpty,
} from '../../../src/components/selection'
const props = defineProps<{ multiple?: boolean; disabled?: boolean }>()
const value = ref<AcceptableValue | AcceptableValue[]>(props.multiple ? [] : null)
</script>
<template>
  <main>
    <SbCombobox v-model="value" :multiple="props.multiple" :disabled="props.disabled">
      <SbComboboxAnchor>
        <SbComboboxInput aria-label="Contact search" />
        <SbComboboxCancel />
        <SbComboboxTrigger />
      </SbComboboxAnchor>
      <SbComboboxContent aria-label="Contacts">
        <SbComboboxGroup
          ><SbComboboxLabel>Fixers</SbComboboxLabel>
          <SbComboboxItem value="Judy">Judy</SbComboboxItem>
          <SbComboboxItem value="Rogue" disabled>Rogue</SbComboboxItem>
        </SbComboboxGroup>
        <SbComboboxSeparator />
        <SbComboboxItem value="Panam">Panam</SbComboboxItem>
        <SbComboboxEmpty>No contacts found</SbComboboxEmpty>
      </SbComboboxContent>
    </SbCombobox>
    <output aria-label="Selected contacts">{{ JSON.stringify(value) }}</output>
  </main>
</template>
