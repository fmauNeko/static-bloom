<script setup lang="ts">
import { ref } from 'vue'
import {
  SbProvider,
  SbTagGroup,
  SbTagGroupItem,
  SbTagGroupItemText,
  SbTagGroupItemDelete,
} from '@static-bloom/vue'
const districts = ref(['Harbor', 'North depot', 'Old quarter'])
function remove(values: unknown[]) {
  districts.value = districts.value.filter((value) => !values.includes(value))
}
</script>

<template>
  <SbProvider>
    <SbTagGroup selection-mode="multiple" aria-label="Active districts" @remove="remove">
      <SbTagGroupItem
        v-for="district in districts"
        :key="district"
        :value="district"
        :text-value="district"
      >
        <SbTagGroupItemText>{{ district }}</SbTagGroupItemText>
        <SbTagGroupItemDelete :label="`Remove ${district}`" />
      </SbTagGroupItem>
    </SbTagGroup>
  </SbProvider>
</template>
