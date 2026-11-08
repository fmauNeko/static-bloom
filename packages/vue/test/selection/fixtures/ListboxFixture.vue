<script setup lang="ts">
import { computed, ref } from 'vue'
import type { AcceptableValue } from 'reka-ui'
import {
  SbListbox,
  SbListboxContent,
  SbListboxItem,
  SbListboxGroup,
  SbListboxGroupLabel,
  SbListboxFilter,
} from '../../../src/components/selection'
const props = defineProps<{ multiple?: boolean; filter?: boolean; disabled?: boolean }>()
const value = ref<AcceptableValue | AcceptableValue[]>(props.multiple ? [] : null)
const search = ref('')
const mods = ['Scope', 'Silencer', 'Barrel']
const filtered = computed(() =>
  mods.filter((mod) => mod.toLowerCase().includes(search.value.toLowerCase())),
)
</script>
<template>
  <main>
    <SbListbox v-model="value" :multiple="props.multiple" :disabled="props.disabled">
      <SbListboxFilter v-if="props.filter" v-model="search" aria-label="Filter mods" />
      <SbListboxContent aria-label="Weapon mods">
        <SbListboxGroup
          ><SbListboxGroupLabel>Attachments</SbListboxGroupLabel>
          <SbListboxItem
            v-for="mod in filtered"
            :key="mod"
            :value="mod"
            :disabled="mod === 'Barrel'"
            >{{ mod }}</SbListboxItem
          >
        </SbListboxGroup>
      </SbListboxContent>
    </SbListbox>
    <output aria-label="Selected mods">{{ JSON.stringify(value) }}</output>
  </main>
</template>
