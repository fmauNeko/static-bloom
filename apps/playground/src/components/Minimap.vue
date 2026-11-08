<script setup lang="ts">
import { computed } from 'vue'
import { MapPin, Siren, Star } from '@lucide/vue'
import { SbBadge, SbHudPanel } from '@static-bloom/vue'
import { formatDistance, game } from '../game'
import { hashString, seededRandom } from '../random'

interface Block {
  readonly x: number
  readonly y: number
  readonly width: number
  readonly height: number
}

const center = 100
const street = 24

/** City blocks around the player, generated once; wide enough for the most zoomed-out view. */
const blocks: readonly Block[] = (() => {
  const random = seededRandom(77)
  const result: Block[] = []
  for (let x = -96; x < 300; x += street) {
    for (let y = -96; y < 300; y += street) {
      if (x > 150 && y > 40) continue
      if (random() < 0.12) continue
      const inset = 2 + random() * 3
      result.push({
        x: x + inset,
        y: y + inset,
        width: street - 6 - random() * 4,
        height: street - 6 - random() * 4,
      })
    }
  }
  return result
})()

const scale = computed(() => game.settings.minimapZoom / 2)
const transform = computed(
  () => `translate(${center} ${center}) scale(${scale.value}) translate(${-center} ${-center})`,
)

const marker = computed(() => {
  const angle = ((hashString(game.objective.title) % 360) * Math.PI) / 180
  const radius = Math.min(84, Math.max(36, game.objective.distanceKm * 45))
  return {
    x: Math.round(center + Math.cos(angle) * radius),
    y: Math.round(center + Math.sin(angle) * radius),
  }
})

const route = computed(() => `M${center} ${center} H${marker.value.x} V${marker.value.y}`)
const distance = computed(() => formatDistance(game.objective.distanceKm))
</script>

<template>
  <SbHudPanel title="Map" class="w-full">
    <svg
      viewBox="0 0 200 200"
      class="block aspect-square w-full overflow-hidden rounded-sm border border-line bg-canvas-sunken"
      role="img"
      :aria-label="`Map of ${game.zone}. Objective ${distance} away.`"
    >
      <g :transform="transform">
        <path
          d="M150 -120 H340 V340 H232 C214 268 196 214 190 160 C186 110 160 70 150 40 Z"
          class="fill-info/15 stroke-info/40"
          stroke-width="1"
        />
        <g class="fill-panel-hover">
          <rect
            v-for="(block, index) in blocks"
            :key="index"
            :x="block.x"
            :y="block.y"
            :width="block.width"
            :height="block.height"
            rx="1.5"
          />
        </g>
        <path
          :d="route"
          class="fill-none stroke-primary"
          stroke-width="2"
          stroke-dasharray="5 4"
          stroke-linecap="round"
        />
        <g :transform="`translate(${marker.x} ${marker.y})`" class="fill-info stroke-canvas-sunken">
          <rect x="-5" y="-5" width="10" height="10" transform="rotate(45)" stroke-width="1.5" />
        </g>
      </g>
      <path
        d="M100 91 L107 108 L100 104 L93 108 Z"
        class="fill-primary stroke-canvas-sunken [filter:drop-shadow(0_0_3px_var(--sb-primary))]"
        stroke-width="1"
      />
      <text
        x="100"
        y="14"
        text-anchor="middle"
        class="fill-fg-muted font-mono text-xs font-semibold"
      >
        N
      </text>
    </svg>
    <div class="mt-3 flex flex-wrap items-center gap-2">
      <SbBadge accent="frost"><MapPin aria-hidden="true" />{{ game.zone }}</SbBadge>
      <SbBadge
        v-if="game.wanted > 0"
        intent="danger"
        role="img"
        :aria-label="`Wanted level ${game.wanted} of 5`"
      >
        <Siren aria-hidden="true" />
        <Star
          v-for="level in 5"
          :key="level"
          aria-hidden="true"
          :class="level <= game.wanted ? 'fill-current' : 'opacity-40'"
        />
      </SbBadge>
    </div>
  </SbHudPanel>
</template>
