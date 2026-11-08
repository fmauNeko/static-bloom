<script setup lang="ts">
import { onMounted, ref } from 'vue'
import {
  SbFlavorSelect,
  SbProvider,
  useFlavor,
  accentNames,
  isAccentName,
  isFlavorPreference,
  type AccentName,
} from '../src'
import Actions from './showcase/Actions.vue'
import Forms from './showcase/Forms.vue'
import Selection from './showcase/Selection.vue'
import Datetime from './showcase/Datetime.vue'
import Color from './showcase/Color.vue'
import Overlays from './showcase/Overlays.vue'
import Navigation from './showcase/Navigation.vue'

const { setFlavor } = useFlavor()
const accent = ref<AccentName>('plasma')
const families = [
  { id: 'actions', label: 'Actions', component: Actions },
  { id: 'forms', label: 'Forms', component: Forms },
  { id: 'selection', label: 'Selection', component: Selection },
  { id: 'datetime', label: 'Date and time', component: Datetime },
  { id: 'color', label: 'Color', component: Color },
  { id: 'overlays', label: 'Overlays', component: Overlays },
  { id: 'navigation', label: 'Navigation', component: Navigation },
] as const

function setAccent(value: AccentName): void {
  accent.value = value
  document.documentElement.dataset['accent'] = value
}

onMounted(() => {
  const query = new URLSearchParams(window.location.search)
  const requestedFlavor = query.get('flavor')
  if (isFlavorPreference(requestedFlavor)) setFlavor(requestedFlavor)
  const requestedAccent = query.get('accent')
  setAccent(isAccentName(requestedAccent) ? requestedAccent : 'plasma')
})
</script>

<template>
  <SbProvider>
    <div class="min-h-dvh bg-canvas font-sans text-fg selection:bg-secondary/35 selection:text-fg">
      <header class="sticky top-0 z-(--sb-z-sticky) border-b border-line bg-canvas-sunken">
        <div
          class="mx-auto flex max-w-screen-2xl flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-8"
        >
          <a
            href="#main"
            class="rounded-md font-display text-xl font-semibold text-bloom focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >STATIC BLOOM</a
          >
          <SbFlavorSelect />
        </div>
      </header>
      <div
        class="mx-auto grid max-w-screen-2xl gap-8 px-4 py-8 sm:px-8 lg:grid-cols-[12rem_minmax(0,1fr)]"
      >
        <aside class="min-w-0">
          <div class="space-y-8 lg:sticky lg:top-24">
            <nav aria-label="Component families" class="flex flex-wrap gap-2 lg:flex-col">
              <a
                v-for="family in families"
                :key="family.id"
                :href="`#family-${family.id}`"
                class="flex min-h-11 items-center rounded-md px-3 text-fg-muted underline-offset-4 hover:bg-panel hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >{{ family.label }}</a
              >
            </nav>
            <div role="group" aria-label="Accent" class="flex flex-wrap gap-2">
              <button
                v-for="name in accentNames"
                :key="name"
                type="button"
                :aria-pressed="accent === name"
                class="min-h-11 rounded-md px-3 text-sm capitalize text-fg-muted hover:bg-panel hover:text-fg aria-pressed:bg-panel-active aria-pressed:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                @click="setAccent(name)"
              >
                {{ name }}
              </button>
            </div>
          </div>
        </aside>
        <main id="main" class="min-w-0 space-y-16 scroll-mt-32">
          <h1 class="font-display text-4xl font-semibold">Vue components</h1>
          <section
            v-for="family in families"
            :id="`family-${family.id}`"
            :key="family.id"
            :aria-label="family.label"
            class="min-w-0 scroll-mt-32 space-y-6 [&_h2]:font-display [&_h2]:text-3xl [&_h2]:font-semibold"
          >
            <component :is="family.component" />
          </section>
        </main>
      </div>
    </div>
  </SbProvider>
</template>
