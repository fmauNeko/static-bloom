<script setup lang="ts">
/*
 * Island: the page flavor as a compact NwSelect. useFlavor() delegates to window.nyxwire (the
 * inline runtime from FlavorScript), so this select, the footer's Astro FlavorSelect and the
 * command palette's flavor commands always agree.
 */
import { computed } from 'vue'
import {
  NwProvider,
  NwSelect,
  NwSelectContent,
  NwSelectItem,
  NwSelectTrigger,
  NwSelectValue,
  isFlavorName,
  useFlavor,
} from '@nyxwire/vue'

const { flavors, resolvedFlavor, setFlavor } = useFlavor()
const label = computed(() => flavors.find((flavor) => flavor.id === resolvedFlavor.value)?.label)

function choose(next: unknown): void {
  if (isFlavorName(next)) setFlavor(next)
}
</script>

<template>
  <NwProvider>
    <NwSelect :model-value="resolvedFlavor" @update:model-value="choose">
      <NwSelectTrigger aria-label="Page flavor" class="w-32">
        <!-- The label is passed in: the items mount with the popup, so nothing else could render on the server. -->
        <NwSelectValue>{{ label }}</NwSelectValue>
      </NwSelectTrigger>
      <NwSelectContent aria-label="Flavors">
        <NwSelectItem v-for="flavor in flavors" :key="flavor.id" :value="flavor.id">
          {{ flavor.label }}
        </NwSelectItem>
      </NwSelectContent>
    </NwSelect>
  </NwProvider>
</template>
