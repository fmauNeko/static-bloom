<script setup lang="ts">
import {
  SbCombobox,
  SbComboboxAnchor,
  SbComboboxInput,
  SbComboboxTrigger,
  SbComboboxCancel,
  SbComboboxContent,
  SbComboboxGroup,
  SbComboboxLabel,
  SbComboboxItem,
  SbComboboxEmpty,
  SbProvider,
} from '@static-bloom/vue'
const contacts = ['Alex Morgan', 'Ren Brooks', 'Sam Vale'] as const
</script>

<template>
  <SbProvider>
    <SbCombobox class="w-full max-w-sm">
      <SbComboboxAnchor>
        <SbComboboxInput aria-label="Dispatch contact" placeholder="Search contacts" />
        <SbComboboxCancel label="Clear contact" /><SbComboboxTrigger label="Show contacts" />
      </SbComboboxAnchor>
      <SbComboboxContent aria-label="Contacts">
        <SbComboboxGroup>
          <SbComboboxLabel>Available crew</SbComboboxLabel>
          <SbComboboxItem v-for="contact in contacts" :key="contact" :value="contact">{{
            contact
          }}</SbComboboxItem>
        </SbComboboxGroup>
        <SbComboboxEmpty>No matching contacts.</SbComboboxEmpty>
      </SbComboboxContent>
    </SbCombobox>
  </SbProvider>
</template>
