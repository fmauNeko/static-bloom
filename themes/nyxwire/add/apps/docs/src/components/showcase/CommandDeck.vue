<script setup lang="ts">
/*
 * Island: the command palette. Route and relay commands only update the status line; the flavor
 * commands call useFlavor(), so they restyle the page like the header select does. Ctrl+K (Cmd+K
 * on macOS) toggles the palette from anywhere on the page once the island has hydrated.
 */
import { onBeforeUnmount, onMounted, ref } from 'vue'
import {
  NwCard,
  NwCardContent,
  NwCardDescription,
  NwCardHeader,
  NwCardTitle,
  NwCommandPalette,
  NwKeyHint,
  NwProvider,
  isFlavorName,
  useFlavor,
} from '@nyxwire/vue'
import type { NwCommand } from '@nyxwire/vue'

const FLAVOR_PREFIX = 'flavor:'

const { flavors, setFlavor } = useFlavor()
const commands: readonly NwCommand[] = [
  { value: 'route:deploy', label: 'Deploy route edge-eu', keywords: ['apply', 'ship'] },
  { value: 'relay:drain', label: 'Drain relay ams-02', keywords: ['maintenance'] },
  { value: 'trace:last', label: 'Trace the last request', keywords: ['hops', 'latency'] },
  ...flavors.map((flavor) => ({
    value: `${FLAVOR_PREFIX}${flavor.id}`,
    label: `Use the ${flavor.label} flavor`,
    keywords: ['theme', flavor.dark ? 'dark' : 'light'],
  })),
]
const open = ref(false)
const last = ref<string>()

function run(value: string): void {
  const command = commands.find((item) => item.value === value)
  if (!command) return
  const flavor = value.startsWith(FLAVOR_PREFIX) ? value.slice(FLAVOR_PREFIX.length) : undefined
  if (isFlavorName(flavor)) setFlavor(flavor)
  last.value = command.label
}

function onKeydown(event: KeyboardEvent): void {
  if (event.key.toLowerCase() !== 'k' || !(event.ctrlKey || event.metaKey)) return
  if (event.altKey || event.shiftKey) return
  event.preventDefault()
  open.value = !open.value
}

onMounted(() => document.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => document.removeEventListener('keydown', onKeydown))
</script>

<template>
  <NwProvider>
    <NwCard as="section" aria-labelledby="command-deck-title">
      <NwCardHeader>
        <NwCardTitle id="command-deck-title" class="text-xl">Command palette</NwCardTitle>
        <NwCardDescription>
          Every console action has a name. Type a few letters, then press Enter.
        </NwCardDescription>
      </NwCardHeader>
      <NwCardContent class="grid justify-items-start gap-4">
        <NwCommandPalette
          v-model:open="open"
          :commands="commands"
          trigger-label="Open the palette"
          description="Route and relay commands only update the line under the button. Flavor commands restyle this page."
          @select="run"
        />
        <NwKeyHint :keys="['Ctrl', 'K']" label="Open from anywhere" />
        <p class="m-0 font-mono text-xs text-fg-muted" role="status">
          {{ last ? `Ran: ${last}` : 'No command run yet' }}
        </p>
      </NwCardContent>
    </NwCard>
  </NwProvider>
</template>
