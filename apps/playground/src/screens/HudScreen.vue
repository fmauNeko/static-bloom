<script setup lang="ts">
import { computed, type Component } from 'vue'
import { Flame, Footprints, Heart, Navigation, Shield } from '@lucide/vue'
import {
  SbBadge,
  SbHudPanel,
  SbKeyHint,
  SbNeonText,
  SbSeparator,
  SbStatBar,
  type SbStatBarProps,
} from '@static-bloom/vue'
import Minimap from '../components/Minimap.vue'
import { jobs } from '../data'
import { formatCredits, formatDistance, game, type Vitals } from '../game'
import { menuScreens } from '../screens'

interface VitalRow {
  readonly key: keyof Vitals
  readonly label: string
  readonly icon: Component
  readonly intent: NonNullable<SbStatBarProps['intent']>
  readonly critical: boolean
}

const vitalRows = computed((): readonly VitalRow[] => {
  const { health, heat } = game.vitals
  return [
    {
      key: 'health',
      label: 'Health',
      icon: Heart,
      intent: health <= 25 ? 'danger' : 'success',
      critical: health <= 25,
    },
    { key: 'stamina', label: 'Stamina', icon: Footprints, intent: 'info', critical: false },
    { key: 'armor', label: 'Armor', icon: Shield, intent: 'secondary', critical: false },
    {
      key: 'heat',
      label: 'Heat',
      icon: Flame,
      intent: heat >= 85 ? 'danger' : 'warning',
      critical: heat >= 85,
    },
  ]
})

const activeJob = computed(() => jobs.find((job) => job.id === game.activeJobId))
const hudScale = computed(() => ({ '--hud-scale': game.settings.hudScale / 100 }))
</script>

<template>
  <main aria-label="HUD" class="pointer-events-none fixed inset-0" :style="hudScale">
    <div class="absolute start-6 top-6">
      <div class="flex w-80 flex-col gap-3 [zoom:var(--hud-scale)]">
        <SbHudPanel title="Vitals" status scanlines>
          <div class="grid gap-3 [&_[data-slot=stat-bar]>span:first-child]:w-20">
            <SbStatBar
              v-for="row in vitalRows"
              :key="row.key"
              :label="row.label"
              :value="game.vitals[row.key]"
              :intent="row.intent"
              :critical="row.critical"
              :glow="row.critical"
              :value-text="`${game.vitals[row.key]} of 100`"
            >
              <template #icon><component :is="row.icon" aria-hidden="true" /></template>
            </SbStatBar>
          </div>
        </SbHudPanel>

        <SbHudPanel title="Objective" intent="info">
          <p class="font-display text-base font-semibold leading-snug text-fg">
            {{ game.objective.title }}
          </p>
          <p class="mt-1 text-sm text-fg-muted">{{ game.objective.detail }}</p>
          <div class="mt-3 flex flex-wrap items-center gap-2">
            <SbBadge intent="info"
              ><Navigation aria-hidden="true" />{{
                formatDistance(game.objective.distanceKm)
              }}</SbBadge
            >
            <SbBadge v-if="activeJob" variant="outline" intent="neutral">{{
              activeJob.id
            }}</SbBadge>
          </div>
        </SbHudPanel>
      </div>
    </div>

    <div class="absolute end-6 top-6">
      <div class="flex w-64 flex-col gap-3 [zoom:var(--hud-scale)]">
        <div
          class="glass flex items-baseline justify-between gap-3 rounded-md border border-line px-4 py-2 shadow-md"
        >
          <span class="font-mono text-xs uppercase tracking-widest text-fg-muted">Credits</span>
          <SbNeonText intent="primary" class="text-2xl font-semibold tabular-nums">{{
            formatCredits(game.credits)
          }}</SbNeonText>
        </div>
        <Minimap v-if="game.settings.showMinimap" />
      </div>
    </div>

    <div v-if="game.settings.showKeyHints" class="absolute inset-x-6 bottom-6 flex justify-center">
      <div
        class="glass flex items-center gap-5 rounded-md border border-line px-4 py-2.5 shadow-md [zoom:var(--hud-scale)]"
      >
        <SbKeyHint :keys="['F']" label="Interact" highlight />
        <SbKeyHint :keys="['Tab']" label="Scanner" />
        <SbKeyHint :keys="['R']" label="Reload" disabled />
        <SbSeparator orientation="vertical" class="h-5" />
        <SbKeyHint
          v-for="screen in menuScreens"
          :key="screen.id"
          :keys="[game.bindings[screen.id]]"
          :label="screen.label"
        />
      </div>
    </div>
  </main>
</template>
