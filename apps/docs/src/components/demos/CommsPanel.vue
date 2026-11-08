<script setup lang="ts">
// Island demo for the Vue islands page, which shows this file's source verbatim.
import { ref, useId } from 'vue'
import {
  SbLabel,
  SbProvider,
  SbSelect,
  SbSelectContent,
  SbSelectItem,
  SbSelectTrigger,
  SbSelectValue,
  SbSlider,
  SbSwitch,
} from '@static-bloom/vue'

const id = useId()
const pushToTalk = ref(true)
const volume = ref([70])
const channel = ref('dispatch')
const channels = [
  { value: 'dispatch', label: 'Dispatch' },
  { value: 'crew', label: 'Crew' },
  { value: 'open', label: 'Open band' },
]
</script>

<template>
  <SbProvider>
    <div class="grid w-full max-w-sm gap-5 rounded-lg border border-line bg-panel p-5 shadow-sm">
      <p class="m-0 font-display text-lg font-semibold text-fg">Comms</p>
      <div class="flex items-center justify-between gap-4">
        <SbLabel :for="`${id}-ptt`">Push to talk</SbLabel>
        <SbSwitch :id="`${id}-ptt`" v-model="pushToTalk" />
      </div>
      <div class="grid gap-3">
        <div class="flex items-center justify-between gap-4">
          <SbLabel as="span">Radio volume</SbLabel>
          <span class="font-mono text-xs text-fg-muted">{{ volume[0] }}%</span>
        </div>
        <!-- The thumb is the focusable control, so it carries the accessible name. -->
        <SbSlider v-model="volume" :max="100" :step="5" :thumb-labels="['Radio volume']" />
      </div>
      <div class="grid gap-2">
        <SbLabel :for="`${id}-channel`">Channel</SbLabel>
        <SbSelect v-model="channel">
          <SbSelectTrigger :id="`${id}-channel`">
            <SbSelectValue placeholder="Pick a channel" />
          </SbSelectTrigger>
          <SbSelectContent>
            <SbSelectItem v-for="item in channels" :key="item.value" :value="item.value">
              {{ item.label }}
            </SbSelectItem>
          </SbSelectContent>
        </SbSelect>
      </div>
    </div>
  </SbProvider>
</template>
