<script setup lang="ts">
import { ref } from 'vue'
import { SbTree, SbTreeItem } from '../../../src/components/navigation'
type Skill = { name: string; children?: Skill[] }
const items: Skill[] = [
  { name: 'Intelligence', children: [{ name: 'Overclock' }] },
  { name: 'Cool' },
]
const selected = ref<Skill>()
const expanded = ref<string[]>([])
</script>
<template>
  <SbTree
    v-model="selected"
    v-model:expanded="expanded"
    :items="items"
    :get-key="(item: Skill) => item.name"
    aria-label="Skills"
    v-slot="{ flattenItems }"
  >
    <SbTreeItem
      v-for="item in flattenItems"
      :key="item._id"
      v-bind="item.bind"
      :has-children="item.hasChildren"
      >{{ item.value.name }}</SbTreeItem
    >
  </SbTree>
  <output>{{ selected?.name }}</output>
</template>
