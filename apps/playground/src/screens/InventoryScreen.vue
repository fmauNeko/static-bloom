<script setup lang="ts">
import { computed, ref } from 'vue'
import { PackageOpen, Search } from '@lucide/vue'
import {
  SbButton,
  SbInput,
  SbProgress,
  SbTabs,
  SbTabsContent,
  SbTabsIndicator,
  SbTabsList,
  SbTabsTrigger,
} from '@static-bloom/vue'
import ItemInspectDialog from '../components/ItemInspectDialog.vue'
import ItemSlot from '../components/ItemSlot.vue'
import { carryCapacityKg, itemCategories, type Item, type ItemCategory } from '../data'
import { carryPercent, carryWeight, ownedItems, quantityOf } from '../inventory'

type CategoryFilter = ItemCategory | 'all'

const category = ref<CategoryFilter>('all')
const query = ref<string | number>('')
const inspected = ref<Item>()
const inspectOpen = ref(false)

function matches(item: Item, filter: CategoryFilter): boolean {
  const needle = String(query.value).trim().toLowerCase()
  return (
    (filter === 'all' || item.category === filter) &&
    (needle === '' || item.name.toLowerCase().includes(needle))
  )
}

const visible = computed(() => ownedItems.value.filter((item) => matches(item, category.value)))
const countOf = (filter: CategoryFilter): number =>
  ownedItems.value.filter((item) => filter === 'all' || item.category === filter).length
const unitCount = computed(() =>
  ownedItems.value.reduce((total, item) => total + quantityOf(item), 0),
)

function onCategory(value: string | number): void {
  const match = itemCategories.find((entry) => entry.id === value)
  if (match) category.value = match.id
}

function inspect(item: Item): void {
  inspected.value = item
  inspectOpen.value = true
}
</script>

<template>
  <div class="flex h-full min-h-0 flex-col gap-4">
    <SbTabs :model-value="category" class="min-h-0 flex-1 gap-4" @update:model-value="onCategory">
      <div class="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <SbTabsList aria-label="Item categories">
          <SbTabsTrigger v-for="entry in itemCategories" :key="entry.id" :value="entry.id">
            {{ entry.label }}
            <span class="font-mono text-xs font-normal tabular-nums text-fg-subtle">{{
              countOf(entry.id)
            }}</span>
          </SbTabsTrigger>
          <SbTabsIndicator />
        </SbTabsList>
        <SbInput
          v-model="query"
          type="search"
          placeholder="Search items"
          aria-label="Search items"
          class="w-64"
        >
          <template #leading><Search aria-hidden="true" /></template>
        </SbInput>
      </div>
      <SbTabsContent
        v-for="entry in itemCategories"
        :key="entry.id"
        :value="entry.id"
        class="min-h-0 flex-1 overflow-y-auto pe-1"
      >
        <ul
          v-if="visible.length > 0"
          class="grid grid-cols-[repeat(auto-fill,minmax(min(11rem,100%),1fr))] gap-3 pb-1"
        >
          <li v-for="item in visible" :key="item.id">
            <ItemSlot :item="item" :previewable="!inspectOpen" @inspect="inspect" />
          </li>
        </ul>
        <div
          v-else
          class="grid h-full min-h-48 place-items-center content-center gap-3 text-center"
        >
          <PackageOpen class="size-8 text-fg-faint" aria-hidden="true" />
          <p class="text-sm text-fg-muted">Nothing in this pocket matches "{{ query }}".</p>
          <SbButton variant="outline" intent="neutral" size="sm" @click="query = ''"
            >Clear search</SbButton
          >
        </div>
      </SbTabsContent>
    </SbTabs>

    <footer class="flex flex-wrap items-center gap-x-4 gap-y-2 pb-4 text-sm">
      <span id="carry-label" class="text-fg-muted">Carry weight</span>
      <SbProgress
        :model-value="carryPercent"
        :intent="carryPercent > 85 ? 'warning' : 'primary'"
        size="sm"
        class="w-64"
        aria-labelledby="carry-label"
      />
      <span class="font-mono tabular-nums text-fg"
        >{{ carryWeight.toFixed(1) }} / {{ carryCapacityKg }} kg</span
      >
      <span class="ms-auto font-mono tabular-nums text-fg-muted">{{ unitCount }} items</span>
    </footer>

    <ItemInspectDialog v-model:open="inspectOpen" :item="inspected" />
  </div>
</template>
