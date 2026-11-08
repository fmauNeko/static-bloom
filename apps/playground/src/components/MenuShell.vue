<script setup lang="ts">
import { computed, nextTick, onMounted, ref, type Component } from 'vue'
import { X } from '@lucide/vue'
import {
  SbButton,
  SbKbd,
  SbKeyHint,
  SbNeonText,
  SbTabs,
  SbTabsContent,
  SbTabsIndicator,
  SbTabsList,
  SbTabsTrigger,
} from '@static-bloom/vue'
import CharacterScreen from '../screens/CharacterScreen.vue'
import InventoryScreen from '../screens/InventoryScreen.vue'
import JobsScreen from '../screens/JobsScreen.vue'
import PhoneScreen from '../screens/PhoneScreen.vue'
import {
  closeMenu,
  formatCredits,
  game,
  isScreenId,
  selectScreen,
  type MenuScreenId,
} from '../game'
import { preview } from '../preview'
import { menuScreens } from '../screens'

interface Hint {
  readonly keys: readonly string[]
  readonly label: string
}

const views = {
  inventory: InventoryScreen,
  phone: PhoneScreen,
  jobs: JobsScreen,
  character: CharacterScreen,
} as const satisfies Record<MenuScreenId, Component>

const screenHints: Partial<Record<MenuScreenId, readonly Hint[]>> = {
  inventory: [
    { keys: ['RMB'], label: 'Item actions' },
    { keys: ['Enter'], label: 'Inspect' },
  ],
}

const hints = computed(() => (game.screen === 'hud' ? [] : (screenHints[game.screen] ?? [])))

function onTab(value: string | number): void {
  if (isScreenId(value)) selectScreen(value)
}

const root = ref<HTMLElement>()

// The client script gives the page keyboard focus when the menu opens: start on the active tab,
// unless the opened screen already focused its own field (the phone's PIN input).
onMounted(async () => {
  await nextTick()
  if (root.value?.contains(document.activeElement)) return
  root.value?.querySelector<HTMLElement>('[role="tab"][data-state="active"]')?.focus()
})
</script>

<template>
  <main
    ref="root"
    aria-label="Menu"
    class="fixed inset-0 flex justify-center bg-backdrop backdrop-blur-md"
    :class="preview.enabled ? 'pt-16' : 'pt-6'"
  >
    <SbTabs
      :model-value="game.screen"
      class="flex size-full max-w-7xl flex-col gap-0 px-6 pb-6"
      @update:model-value="onTab"
    >
      <header class="flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-line">
        <SbTabsList aria-label="Menu screens" class="border-b-0">
          <SbTabsTrigger v-for="screen in menuScreens" :key="screen.id" :value="screen.id">
            <component :is="screen.icon" class="size-4" aria-hidden="true" />
            {{ screen.label }}
            <SbKbd size="sm">{{ game.bindings[screen.id] }}</SbKbd>
          </SbTabsTrigger>
          <SbTabsIndicator />
        </SbTabsList>
        <div class="ms-auto flex items-center gap-5 pb-1">
          <p class="flex items-baseline gap-2">
            <span class="font-mono text-xs uppercase tracking-widest text-fg-muted">Credits</span>
            <SbNeonText intent="primary" class="text-xl font-semibold tabular-nums">{{
              formatCredits(game.credits)
            }}</SbNeonText>
          </p>
          <SbButton variant="outline" intent="neutral" size="sm" @click="closeMenu">
            <X aria-hidden="true" />
            Close
            <SbKbd size="sm">{{ game.bindings.hud }}</SbKbd>
          </SbButton>
        </div>
      </header>

      <SbTabsContent
        v-for="screen in menuScreens"
        :key="screen.id"
        :value="screen.id"
        class="min-h-0 flex-1 pt-5"
      >
        <component :is="views[screen.id]" />
      </SbTabsContent>

      <footer class="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line pt-3">
        <SbKeyHint :keys="[game.bindings.hud]" label="Close" />
        <SbKeyHint v-if="preview.enabled" :keys="['Esc']" label="Close (preview)" />
        <SbKeyHint v-for="hint in hints" :key="hint.label" :keys="hint.keys" :label="hint.label" />
      </footer>
    </SbTabs>
  </main>
</template>
