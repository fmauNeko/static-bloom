<script setup lang="ts">
import { ref } from 'vue'
import type { AcceptableValue } from 'reka-ui'
import {
  SbSelect,
  SbSelectTrigger,
  SbSelectValue,
  SbSelectContent,
  SbSelectItem,
  SbSelectGroup,
  SbSelectLabel,
  SbSelectSeparator,
} from '../../../src/components/selection'
const props = defineProps<{
  disabled?: boolean
  invalid?: boolean
  position?: 'popper' | 'item-aligned'
}>()
const value = ref<AcceptableValue>('watson')
</script>
<template>
  <main>
    <form aria-label="Spawn">
      <SbSelect v-model="value" name="district" :disabled="props.disabled">
        <SbSelectTrigger aria-label="Spawn district" :invalid="props.invalid"
          ><SbSelectValue placeholder="Choose district"
        /></SbSelectTrigger>
        <SbSelectContent :position="props.position" aria-label="Districts">
          <SbSelectGroup
            ><SbSelectLabel>Night City</SbSelectLabel>
            <SbSelectItem value="watson">Watson</SbSelectItem>
            <SbSelectItem value="locked" disabled>City Center</SbSelectItem>
            <SbSelectItem value="westbrook">Westbrook</SbSelectItem>
          </SbSelectGroup>
          <SbSelectSeparator />
          <SbSelectItem value="badlands">Badlands</SbSelectItem>
        </SbSelectContent>
      </SbSelect>
      <output aria-label="Selected district">{{ value }}</output>
    </form>
  </main>
</template>
