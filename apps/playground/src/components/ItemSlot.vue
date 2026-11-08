<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  SbBadge,
  SbCard,
  SbContextMenu,
  SbContextMenuContent,
  SbContextMenuItem,
  SbContextMenuLabel,
  SbContextMenuSeparator,
  SbContextMenuShortcut,
  SbContextMenuTrigger,
  SbHoverCard,
  SbHoverCardContent,
  SbHoverCardTrigger,
} from '@static-bloom/vue'
import { rarityAccent, type Item } from '../data'
import { formatCredits } from '../game'
import { canSell, canUse, dropItem, quantityOf, sellItem, useItem } from '../inventory'

const props = defineProps<{
  readonly item: Item
  /** False while another layer (the inspect dialog) owns the screen. */
  readonly previewable: boolean
}>()
const emit = defineEmits<{ inspect: [item: Item] }>()

const accent = computed(() => rarityAccent[props.item.rarity])
const tint = computed(() => ({ '--_r': `var(--sb-${accent.value})` }))
const quantity = computed(() => quantityOf(props.item))
const hoverOpen = ref(false)
const menuOpen = ref(false)

// The hover card's open timer keeps running after a click or a right-click: drop late opens.
function onHoverOpen(open: boolean): void {
  hoverOpen.value = open && props.previewable && !menuOpen.value
}

function onMenuOpen(open: boolean): void {
  menuOpen.value = open
  if (open) hoverOpen.value = false
}
</script>

<template>
  <!-- Reka's popper context is not scoped: the context-menu trigger stays outside the hover card
       root, or the menu would anchor to the hover card's root and open off-screen. -->
  <SbContextMenu @update:open="onMenuOpen">
    <SbContextMenuTrigger as="div" class="size-full">
      <SbHoverCard :open="hoverOpen" :open-delay="400" :close-delay="80" @update:open="onHoverOpen">
        <SbHoverCardTrigger as-child>
          <SbCard
            as="button"
            type="button"
            variant="interactive"
            class="size-full text-start"
            :style="tint"
            :aria-label="`${item.name}, ${item.rarity}, ${quantity} in bag`"
            @click="emit('inspect', item)"
          >
            <span class="flex items-center justify-between gap-2 px-3 pt-3">
              <SbBadge :accent="accent" size="sm" class="capitalize">{{ item.rarity }}</SbBadge>
              <span v-if="quantity > 1" class="font-mono text-xs tabular-nums text-fg-muted"
                >x{{ quantity }}</span
              >
            </span>
            <span
              class="grid place-items-center py-5 bg-[radial-gradient(circle_at_50%_50%,color-mix(in_oklab,var(--_r)_20%,transparent),transparent_65%)]"
            >
              <component
                :is="item.icon"
                class="size-10 text-(color:--_r)"
                :stroke-width="1.5"
                aria-hidden="true"
              />
            </span>
            <span class="block border-t border-line px-3 py-2.5">
              <span class="block truncate font-display text-sm font-semibold text-fg">{{
                item.name
              }}</span>
              <span
                class="mt-0.5 flex justify-between font-mono text-xs tabular-nums text-fg-subtle"
              >
                <span>{{ item.weight }} kg</span>
                <span v-if="item.value > 0">{{ formatCredits(item.value) }} cr</span>
              </span>
            </span>
          </SbCard>
        </SbHoverCardTrigger>
        <SbHoverCardContent variant="glass" side="right" align="start" class="w-72">
          <div class="flex items-start justify-between gap-3">
            <p class="font-display text-base font-semibold leading-snug text-fg">{{ item.name }}</p>
            <SbBadge :accent="accent" size="sm" class="capitalize">{{ item.rarity }}</SbBadge>
          </div>
          <p class="mt-1 text-sm text-fg-muted">{{ item.description }}</p>
          <dl
            class="mt-3 grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 border-t border-line pt-3 text-sm"
          >
            <template v-for="stat in item.stats" :key="stat.label">
              <dt class="text-fg-muted">{{ stat.label }}</dt>
              <dd class="text-end font-mono tabular-nums text-fg">{{ stat.value }}</dd>
            </template>
            <dt class="text-fg-muted">Weight</dt>
            <dd class="text-end font-mono tabular-nums text-fg">{{ item.weight }} kg</dd>
          </dl>
        </SbHoverCardContent>
      </SbHoverCard>
    </SbContextMenuTrigger>
    <SbContextMenuContent class="min-w-52">
      <SbContextMenuLabel>{{ item.name }}</SbContextMenuLabel>
      <SbContextMenuItem :disabled="!canUse(item)" @select="useItem(item)">Use</SbContextMenuItem>
      <SbContextMenuItem @select="emit('inspect', item)"
        >Inspect<SbContextMenuShortcut>Enter</SbContextMenuShortcut></SbContextMenuItem
      >
      <SbContextMenuItem :disabled="!canSell(item)" @select="sellItem(item)">
        Sell
        <SbContextMenuShortcut v-if="item.value > 0"
          >{{ formatCredits(item.value) }} cr</SbContextMenuShortcut
        >
      </SbContextMenuItem>
      <SbContextMenuSeparator />
      <SbContextMenuItem intent="danger" @select="dropItem(item)">Drop</SbContextMenuItem>
    </SbContextMenuContent>
  </SbContextMenu>
</template>
