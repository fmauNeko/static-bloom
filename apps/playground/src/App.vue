<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted } from 'vue'
import { SbProvider, SbToaster, useFlavor } from '@static-bloom/vue'
import MenuShell from './components/MenuShell.vue'
import PreviewBackdrop from './components/PreviewBackdrop.vue'
import PreviewToolbar from './components/PreviewToolbar.vue'
import HudScreen from './screens/HudScreen.vue'
import { closeMenu, game, notify, screenIds, toggleScreen } from './game'
import { onLua } from './open77'
import { preview, toggleBackdrop } from './preview'
import { applyHudPatch, parseHudState, parseMenuOpen, parseToast } from './protocol'

// Blackout is the in-game default: its darkest neutrals give text on glass the most contrast over bright scenes.
useFlavor({ defaultFlavor: 'blackout', defaults: { dark: 'blackout' } })

// Registered during setup, before main.ts calls Open77.ready(), so the first page:send is never missed.
onLua('hud:state', (payload) => applyHudPatch(parseHudState(payload)))
onLua('menu:open', (payload) => {
  game.screen = parseMenuOpen(payload)
})
onLua('menu:close', () => {
  game.screen = 'hud'
})
onLua('hud:toast', (payload) => {
  const options = parseToast(payload)
  if (options) notify(options)
})

function isTyping(target: EventTarget | null): boolean {
  return (
    target instanceof HTMLInputElement ||
    target instanceof HTMLTextAreaElement ||
    (target instanceof HTMLElement && target.isContentEditable)
  )
}

/** An open Reka layer (dialog, menu, popover, tooltip) handles Escape itself. */
function hasOpenLayer(): boolean {
  return document.querySelector('[data-dismissable-layer]') !== null
}

function onKeydown(event: KeyboardEvent): void {
  if (event.repeat || event.ctrlKey || event.altKey || event.metaKey) return
  const isFunctionKey = /^F\d{1,2}$/.test(event.key)
  if (!isFunctionKey && isTyping(event.target)) return
  const screen = screenIds.find((id) => game.bindings[id].toLowerCase() === event.key.toLowerCase())
  if (screen !== undefined) {
    event.preventDefault()
    toggleScreen(screen)
    return
  }
  if (event.key === 'Escape' && game.screen !== 'hud' && !hasOpenLayer()) {
    closeMenu()
    return
  }
  if (preview.enabled && (event.key === 'b' || event.key === 'B')) toggleBackdrop()
}

// The browser-preview toolbar sits top-center: keep top-center toasts below it.
const toasterOffset = computed(() =>
  preview.enabled && game.settings.toastPosition === 'top-center' ? 'top-16' : '',
)

onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <SbProvider>
    <PreviewBackdrop v-if="preview.enabled && preview.backdrop" />
    <HudScreen v-if="game.screen === 'hud'" />
    <MenuShell v-if="game.screen !== 'hud'" />
    <PreviewToolbar v-if="preview.enabled" />
    <SbToaster :position="game.settings.toastPosition" :class="toasterOffset" />
  </SbProvider>
</template>
