<script setup lang="ts">
import { seededRandom } from '../random'

interface Box {
  readonly x: number
  readonly y: number
  readonly width: number
  readonly height: number
}

type WindowTone = 'warm' | 'cold' | 'pink' | 'mint'

interface Skyline {
  readonly buildings: readonly Box[]
  readonly windows: Readonly<Record<WindowTone, readonly Box[]>>
}

interface Layer {
  readonly seed: number
  readonly minWidth: number
  readonly maxWidth: number
  readonly minHeight: number
  readonly maxHeight: number
  readonly litChance: number
}

const horizon = 700

function pickTone(roll: number): WindowTone {
  if (roll < 0.58) return 'warm'
  if (roll < 0.86) return 'cold'
  if (roll < 0.95) return 'pink'
  return 'mint'
}

/** One row of buildings across the 1600-unit-wide scene, with a grid of lit windows on each. */
function buildSkyline(layer: Layer): Skyline {
  const random = seededRandom(layer.seed)
  const buildings: Box[] = []
  const windows: Record<WindowTone, Box[]> = { warm: [], cold: [], pink: [], mint: [] }
  let x = -30
  while (x < 1630) {
    const width = layer.minWidth + random() * (layer.maxWidth - layer.minWidth)
    const height = layer.minHeight + random() * (layer.maxHeight - layer.minHeight)
    const top = horizon - height
    buildings.push({ x, y: top, width, height })
    if (layer.litChance > 0) {
      for (let wy = top + 14; wy < horizon - 18; wy += 15) {
        for (let wx = x + 8; wx < x + width - 10; wx += 11) {
          if (random() < layer.litChance)
            windows[pickTone(random())].push({ x: wx, y: wy, width: 4, height: 6 })
        }
      }
    }
    x += width + 4 + random() * 18
  }
  return { buildings, windows }
}

const far = buildSkyline({
  seed: 11,
  minWidth: 40,
  maxWidth: 110,
  minHeight: 160,
  maxHeight: 400,
  litChance: 0.05,
})
const mid = buildSkyline({
  seed: 23,
  minWidth: 70,
  maxWidth: 150,
  minHeight: 230,
  maxHeight: 520,
  litChance: 0.22,
})
const tones: readonly WindowTone[] = ['warm', 'cold', 'pink', 'mint']

const rain: readonly Box[] = (() => {
  const random = seededRandom(5)
  return Array.from({ length: 140 }, () => ({
    x: random() * 1700,
    y: random() * 900,
    width: 0,
    height: 18 + random() * 30,
  }))
})()
</script>

<template>
  <div
    class="backdrop pointer-events-none fixed inset-0 overflow-hidden"
    data-flavor="midnight"
    data-theme="dark"
    aria-hidden="true"
  >
    <div class="sky absolute inset-0" />
    <svg
      class="absolute inset-0 size-full"
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMax slice"
    >
      <defs>
        <linearGradient id="beam" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" class="beam-stop" stop-opacity="0.22" />
          <stop offset="1" class="beam-stop" stop-opacity="0" />
        </linearGradient>
        <linearGradient id="street" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" class="street-top" />
          <stop offset="1" class="street-bottom" />
        </linearGradient>
      </defs>
      <polygon points="430,700 520,700 760,0 640,0" fill="url(#beam)" />
      <polygon points="1130,700 1190,700 980,0 900,0" fill="url(#beam)" />
      <g class="far">
        <rect
          v-for="(box, index) in far.buildings"
          :key="index"
          :x="box.x"
          :y="box.y"
          :width="box.width"
          :height="box.height"
        />
      </g>
      <g class="far-windows">
        <rect
          v-for="(box, index) in far.windows.warm"
          :key="index"
          :x="box.x"
          :y="box.y"
          :width="box.width"
          :height="box.height"
        />
      </g>
      <g class="mid">
        <rect
          v-for="(box, index) in mid.buildings"
          :key="index"
          :x="box.x"
          :y="box.y"
          :width="box.width"
          :height="box.height"
        />
      </g>
      <g v-for="tone in tones" :key="tone" :class="`window-${tone}`">
        <rect
          v-for="(box, index) in mid.windows[tone]"
          :key="index"
          :x="box.x"
          :y="box.y"
          :width="box.width"
          :height="box.height"
        />
      </g>
      <g class="near">
        <path d="M0 900 V120 H96 V60 H150 V150 H236 V900 Z" />
        <path d="M1352 900 V210 H1418 V96 H1496 V170 H1600 V900 Z" />
        <rect x="600" y="560" width="140" height="340" />
        <rect x="900" y="590" width="120" height="310" />
      </g>
      <g class="sign sign-plasma">
        <rect x="246" y="230" width="34" height="250" rx="4" />
        <path
          d="M256 258 h14 M256 290 h14 M256 322 h14 M256 354 h14 M256 386 h14 M256 418 h14 M256 450 h14"
        />
      </g>
      <g class="sign sign-coolant">
        <rect x="1376" y="300" width="160" height="44" rx="6" />
        <path d="M1394 322 h40 M1446 322 h24 M1482 322 h36" />
      </g>
      <g class="sign sign-halogen">
        <rect x="612" y="586" width="116" height="26" rx="3" />
      </g>
      <rect x="0" y="700" width="1600" height="200" fill="url(#street)" />
      <g class="reflections">
        <rect x="240" y="712" width="46" height="150" />
        <rect x="1376" y="712" width="160" height="120" />
        <rect x="612" y="716" width="116" height="90" />
      </g>
    </svg>
    <div class="haze absolute inset-x-0 bottom-0 h-1/2" />
    <svg
      class="rain absolute inset-x-0 top-0 h-[200%] w-full motion-reduce:animate-none"
      viewBox="0 0 1600 1800"
      preserveAspectRatio="none"
    >
      <g v-for="offset in [0, 900]" :key="offset" :transform="`translate(0 ${offset})`">
        <line
          v-for="(drop, index) in rain"
          :key="index"
          :x1="drop.x"
          :y1="drop.y"
          :x2="drop.x - drop.height * 0.18"
          :y2="drop.y + drop.height"
        />
      </g>
    </svg>
    <div class="grain absolute inset-0" />
  </div>
</template>

<style scoped>
.backdrop {
  z-index: -1;
}

.sky {
  background:
    radial-gradient(
      ellipse 60% 40% at 28% 78%,
      color-mix(in oklab, var(--sb-plasma) 34%, transparent),
      transparent 70%
    ),
    radial-gradient(
      ellipse 50% 35% at 78% 74%,
      color-mix(in oklab, var(--sb-coolant) 18%, transparent),
      transparent 70%
    ),
    linear-gradient(
      180deg,
      var(--sb-crust) 0%,
      color-mix(in oklab, var(--sb-ultraviolet) 18%, var(--sb-crust)) 45%,
      color-mix(in oklab, var(--sb-plasma) 26%, var(--sb-mantle)) 76%,
      var(--sb-crust) 100%
    );
}

.beam-stop {
  stop-color: var(--sb-frost);
}

.street-top {
  stop-color: color-mix(in oklab, var(--sb-ultraviolet) 12%, var(--sb-crust));
}

.street-bottom {
  stop-color: var(--sb-crust);
}

.far {
  fill: color-mix(in oklab, var(--sb-ultraviolet) 26%, var(--sb-mantle));
  opacity: 0.85;
}

.far-windows {
  fill: color-mix(in oklab, var(--sb-halogen) 45%, transparent);
}

.mid {
  fill: color-mix(in oklab, var(--sb-ultraviolet) 9%, var(--sb-crust));
}

.window-warm {
  fill: color-mix(in oklab, var(--sb-halogen) 70%, transparent);
}

.window-cold {
  fill: color-mix(in oklab, var(--sb-frost) 60%, transparent);
}

.window-pink {
  fill: color-mix(in oklab, var(--sb-plasma) 75%, transparent);
}

.window-mint {
  fill: color-mix(in oklab, var(--sb-coolant) 70%, transparent);
}

.near {
  fill: var(--sb-crust);
}

.sign {
  fill: color-mix(in oklab, currentColor 14%, var(--sb-crust));
  stroke: currentColor;
  stroke-width: 3;
  stroke-linecap: round;
  filter: drop-shadow(0 0 6px currentColor)
    drop-shadow(0 0 18px color-mix(in oklab, currentColor 60%, transparent));
}

.sign-plasma {
  color: var(--sb-plasma);
}

.sign-coolant {
  color: var(--sb-coolant);
}

.sign-halogen {
  color: var(--sb-halogen);
}

.reflections {
  fill: color-mix(in oklab, var(--sb-plasma) 22%, transparent);
  filter: blur(6px);
}

.haze {
  background: linear-gradient(
    180deg,
    transparent,
    color-mix(in oklab, var(--sb-ultraviolet) 16%, transparent) 45%,
    color-mix(in oklab, var(--sb-crust) 70%, transparent)
  );
}

.rain {
  stroke: color-mix(in oklab, var(--sb-frost) 38%, transparent);
  stroke-width: 1.2;
  animation: rain-fall 1.1s linear infinite;
}

.grain {
  background-image: var(--sb-noise);
  opacity: 0.07;
  mix-blend-mode: overlay;
}

@keyframes rain-fall {
  from {
    transform: translateY(-50%);
  }
  to {
    transform: translateY(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .rain {
    animation: none;
  }
}
</style>
