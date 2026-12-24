<script setup lang="ts">
// Island: the sample relays in an NwDataTable. Every column sorts; the cell slot adds units to the
// numbers and turns the state into a badge.
import { ref } from 'vue'
import { NwBadge, NwDataTable, NwProvider } from '@nyxwire/vue'
import type { Intent, NwColumn, NwSort } from '@nyxwire/vue'
import { relays } from './relays'
import type { Relay, RelayState } from './relays'

const columns: readonly NwColumn<Relay>[] = [
  { key: 'id', label: 'Relay', cell: (relay) => relay.id, sortable: true },
  { key: 'city', label: 'City', cell: (relay) => relay.city, sortable: true },
  { key: 'p95', label: 'p95 latency', cell: (relay) => relay.p95, sortable: true },
  { key: 'load', label: 'Load', cell: (relay) => relay.load, sortable: true },
  { key: 'state', label: 'State', cell: (relay) => relay.state, sortable: true },
]

const tones: Readonly<Record<RelayState, Intent>> = {
  Serving: 'success',
  Draining: 'warning',
  Standby: 'neutral',
}

const sort = ref<NwSort>()
</script>

<template>
  <NwProvider>
    <NwDataTable
      v-model:sort="sort"
      caption="Sample data: six relays in three regions"
      :rows="relays"
      :columns="columns"
      :row-key="(relay) => relay.id"
      hover
    >
      <template #cell="{ row, column }">
        <code v-if="column.key === 'id'">{{ row.id }}</code>
        <template v-else-if="column.key === 'p95'">{{ row.p95 }} ms</template>
        <template v-else-if="column.key === 'load'">{{ row.load }}%</template>
        <NwBadge v-else-if="column.key === 'state'" :intent="tones[row.state]" variant="soft">
          {{ row.state }}
        </NwBadge>
        <template v-else>{{ column.cell(row) }}</template>
      </template>
    </NwDataTable>
  </NwProvider>
</template>
