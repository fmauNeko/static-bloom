<script setup lang="ts">
import { ref } from 'vue'
import { SbProvider, SbTree, SbTreeItem } from '@static-bloom/vue'

interface Perk {
  name: string
  children?: Perk[]
}

const perks: Perk[] = [
  { name: 'Driving', children: [{ name: 'Drift control' }, { name: 'Pursuit evasion' }] },
  { name: 'Hacking', children: [{ name: 'Camera loop' }, { name: 'Door override' }] },
  { name: 'Stamina' },
]
const selected = ref<Perk>()
const expanded = ref(['Driving'])
</script>

<template>
  <SbProvider>
    <div class="grid w-full max-w-sm gap-3">
      <SbTree
        v-slot="{ flattenItems }"
        v-model="selected"
        v-model:expanded="expanded"
        :items="perks"
        :get-key="(perk: Perk) => perk.name"
        aria-label="Perk tree"
        class="m-0 list-none p-0"
      >
        <SbTreeItem
          v-for="item in flattenItems"
          :key="item._id"
          v-bind="item.bind"
          :has-children="item.hasChildren"
        >
          {{ item.value.name }}
        </SbTreeItem>
      </SbTree>
      <output class="text-sm text-fg-muted">Selected: {{ selected?.name ?? 'none' }}</output>
    </div>
  </SbProvider>
</template>
