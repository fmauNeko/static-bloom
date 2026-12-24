<script setup lang="ts">
// The route form of the console island. It is a child of RouteConsole.vue because useToast() reads
// the queue of an ancestor NwProvider.
import { computed, onBeforeUnmount, ref, useId } from 'vue'
import {
  NwButton,
  NwCard,
  NwCardContent,
  NwCardDescription,
  NwCardFooter,
  NwCardHeader,
  NwCardTitle,
  NwLabel,
  NwSelect,
  NwSelectContent,
  NwSelectItem,
  NwSelectTrigger,
  NwSelectValue,
  NwSlider,
  NwSwitch,
  useToast,
} from '@nyxwire/vue'
import { relays } from './relays'
import type { Relay } from './relays'

interface RouteConfig {
  readonly relayId: string
  readonly share: number
  readonly failover: boolean
}

const ROUTE = 'edge-eu'
/** Stands in for the deploy request; long enough to show the busy state. */
const DEPLOY_MS = 900

const { toast } = useToast()
const live = ref<RouteConfig>({ relayId: 'fra-01', share: 60, failover: true })
const relayId = ref(live.value.relayId)
const share = ref([live.value.share])
const failover = ref(live.value.failover)
const deploying = ref(false)
const relayField = useId()
let timer: ReturnType<typeof setTimeout> | undefined

const optionLabel = (relay: Relay): string =>
  relay.state === 'Serving'
    ? `${relay.id} · ${relay.city}`
    : `${relay.id} · ${relay.city} (${relay.state.toLowerCase()})`
const relayLabel = computed(() => {
  const relay = relays.find((item) => item.id === relayId.value)
  return relay ? optionLabel(relay) : relayId.value
})
const describe = (config: RouteConfig): string =>
  `${config.share}% of ${ROUTE} through ${config.relayId}, failover ${config.failover ? 'on' : 'off'}`
const status = computed(() =>
  deploying.value ? `Deploying ${ROUTE} to ${relayId.value}...` : `Live: ${describe(live.value)}`,
)

function deploy(): void {
  if (deploying.value) return
  const [percent = live.value.share] = share.value
  const next: RouteConfig = { relayId: relayId.value, share: percent, failover: failover.value }
  deploying.value = true
  timer = setTimeout(() => {
    live.value = next
    deploying.value = false
    toast({ title: 'Route deployed', description: `${describe(next)}.`, intent: 'success' })
  }, DEPLOY_MS)
}

onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <NwCard as="section" aria-labelledby="route-console-title">
    <NwCardHeader>
      <NwCardTitle id="route-console-title" class="text-xl">Route {{ ROUTE }}</NwCardTitle>
      <NwCardDescription>
        Choose the relay that carries this route and how much of its traffic the relay takes.
      </NwCardDescription>
    </NwCardHeader>
    <NwCardContent class="grid gap-5">
      <div class="grid gap-2">
        <NwLabel :for="relayField">Relay</NwLabel>
        <NwSelect v-model="relayId" :disabled="deploying">
          <NwSelectTrigger :id="relayField">
            <NwSelectValue>{{ relayLabel }}</NwSelectValue>
          </NwSelectTrigger>
          <NwSelectContent>
            <NwSelectItem
              v-for="relay in relays"
              :key="relay.id"
              :value="relay.id"
              :disabled="relay.state !== 'Serving'"
            >
              {{ optionLabel(relay) }}
            </NwSelectItem>
          </NwSelectContent>
        </NwSelect>
      </div>
      <div class="grid gap-3">
        <div class="flex items-center justify-between gap-4">
          <NwLabel as="span">Traffic share</NwLabel>
          <span class="font-mono text-xs text-fg-muted tabular-nums"> {{ share[0] }}% </span>
        </div>
        <!-- The thumb is the focusable control, so it carries the accessible name. -->
        <NwSlider
          v-model="share"
          :min="5"
          :max="100"
          :step="5"
          :disabled="deploying"
          :thumb-labels="['Traffic share']"
        />
      </div>
      <label class="inline-flex min-h-10 items-center gap-3 text-sm">
        <NwSwitch
          v-model="failover"
          :disabled="deploying"
          aria-label="Fail over to the next relay"
        />
        Fail over to the next relay
      </label>
    </NwCardContent>
    <NwCardFooter class="flex-wrap gap-x-4 gap-y-3">
      <NwButton :loading="deploying" @click="deploy">Deploy route</NwButton>
      <p class="m-0 font-mono text-xs text-fg-muted" role="status">
        {{ status }}
      </p>
    </NwCardFooter>
  </NwCard>
</template>
