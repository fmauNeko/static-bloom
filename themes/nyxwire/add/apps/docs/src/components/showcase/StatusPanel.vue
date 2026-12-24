<script setup lang="ts">
/*
 * Island: network status as a HUD panel. The region tabs swap one data set under a single tab
 * panel, so the same nw-meter elements stay mounted and their fills travel between regions.
 */
import { computed, ref, useId } from 'vue'
import {
  NwBadge,
  NwHudPanel,
  NwProvider,
  NwTabs,
  NwTabsContent,
  NwTabsList,
  NwTabsTrigger,
} from '@nyxwire/vue'

interface Gauge {
  readonly key: 'relays' | 'latency' | 'loss'
  readonly label: string
  readonly display: string
  readonly value: number
  readonly max: number
  /** Spoken value: the number with its unit and its budget. */
  readonly text: string
  /** Close to its budget. */
  readonly warn?: boolean
}

interface Region {
  readonly id: string
  readonly label: string
  readonly status: string
  readonly intent: 'success' | 'warning'
  readonly gauges: readonly Gauge[]
  readonly facts: readonly { readonly term: string; readonly detail: string }[]
}

const euWest: Region = {
  id: 'eu-west',
  label: 'EU West',
  status: 'Operational',
  intent: 'success',
  gauges: [
    {
      key: 'relays',
      label: 'Relays online',
      display: '14 / 16',
      value: 14,
      max: 16,
      text: '14 of 16 relays',
    },
    {
      key: 'latency',
      label: 'p95 latency',
      display: '38 ms',
      value: 38,
      max: 80,
      text: '38 milliseconds of an 80 millisecond budget',
    },
    {
      key: 'loss',
      label: 'Packet loss',
      display: '0.02%',
      value: 0.02,
      max: 0.5,
      text: '0.02 percent of a 0.5 percent budget',
    },
  ],
  facts: [
    { term: 'Routes', detail: '128' },
    { term: 'Egress', detail: '4.2 Gbps' },
    { term: 'Failover', detail: 'Armed' },
  ],
}

const usEast: Region = {
  id: 'us-east',
  label: 'US East',
  status: 'Degraded',
  intent: 'warning',
  gauges: [
    {
      key: 'relays',
      label: 'Relays online',
      display: '11 / 12',
      value: 11,
      max: 12,
      text: '11 of 12 relays',
    },
    {
      key: 'latency',
      label: 'p95 latency',
      display: '71 ms',
      value: 71,
      max: 80,
      text: '71 milliseconds of an 80 millisecond budget',
      warn: true,
    },
    {
      key: 'loss',
      label: 'Packet loss',
      display: '0.31%',
      value: 0.31,
      max: 0.5,
      text: '0.31 percent of a 0.5 percent budget',
      warn: true,
    },
  ],
  facts: [
    { term: 'Routes', detail: '96' },
    { term: 'Egress', detail: '3.1 Gbps' },
    { term: 'Failover', detail: 'In use' },
  ],
}

const apSouth: Region = {
  id: 'ap-south',
  label: 'AP South',
  status: 'Operational',
  intent: 'success',
  gauges: [
    {
      key: 'relays',
      label: 'Relays online',
      display: '8 / 8',
      value: 8,
      max: 8,
      text: '8 of 8 relays',
    },
    {
      key: 'latency',
      label: 'p95 latency',
      display: '52 ms',
      value: 52,
      max: 80,
      text: '52 milliseconds of an 80 millisecond budget',
    },
    {
      key: 'loss',
      label: 'Packet loss',
      display: '0.04%',
      value: 0.04,
      max: 0.5,
      text: '0.04 percent of a 0.5 percent budget',
    },
  ],
  facts: [
    { term: 'Routes', detail: '61' },
    { term: 'Egress', detail: '1.7 Gbps' },
    { term: 'Failover', detail: 'Armed' },
  ],
}

const regions: readonly Region[] = [euWest, usEast, apSouth]
const regionId = ref(euWest.id)
const region = computed(() => regions.find((item) => item.id === regionId.value) ?? euWest)
const uid = useId()
</script>

<template>
  <NwProvider>
    <NwTabs v-model="regionId" variant="pill" size="sm" stretch>
      <NwHudPanel
        title="Network status"
        title-as="h2"
        :intent="region.intent"
        scanlines
        class="wire wire-glow"
      >
        <template #actions>
          <NwBadge :intent="region.intent" variant="soft" dot>{{ region.status }}</NwBadge>
        </template>
        <div class="grid gap-5">
          <NwTabsList aria-label="Region">
            <NwTabsTrigger v-for="item in regions" :key="item.id" :value="item.id">
              {{ item.label }}
            </NwTabsTrigger>
          </NwTabsList>
          <NwTabsContent :value="region.id" class="grid gap-5">
            <div v-for="gauge in region.gauges" :key="gauge.key" class="grid gap-2">
              <div class="flex justify-between gap-4 font-mono text-xs">
                <span :id="`${uid}-${gauge.key}`" class="text-fg-muted">{{ gauge.label }}</span>
                <span class="tabular-nums">{{ gauge.display }}</span>
              </div>
              <div
                class="nw-meter"
                :class="{ 'nw-meter-warning': gauge.warn }"
                role="meter"
                :aria-labelledby="`${uid}-${gauge.key}`"
                aria-valuemin="0"
                :aria-valuemax="gauge.max"
                :aria-valuenow="gauge.value"
                :aria-valuetext="gauge.text"
                :style="{ '--nw-value': (100 * gauge.value) / gauge.max }"
              >
                <div class="nw-meter-fill" />
              </div>
            </div>
            <dl class="m-0 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 border-t border-line pt-4">
              <template v-for="fact in region.facts" :key="fact.term">
                <dt class="text-fg-muted">{{ fact.term }}</dt>
                <dd class="m-0 text-end font-mono text-xs">{{ fact.detail }}</dd>
              </template>
            </dl>
          </NwTabsContent>
          <p class="m-0 text-xs text-fg-muted">Sample data. Patchbay is a fictional product.</p>
        </div>
      </NwHudPanel>
    </NwTabs>
  </NwProvider>
</template>
