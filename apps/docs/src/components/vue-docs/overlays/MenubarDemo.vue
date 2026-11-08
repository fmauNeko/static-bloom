<script setup lang="ts">
import { ref } from 'vue'
import {
  SbMenubar,
  SbMenubarCheckboxItem,
  SbMenubarContent,
  SbMenubarItem,
  SbMenubarLabel,
  SbMenubarMenu,
  SbMenubarRadioGroup,
  SbMenubarRadioItem,
  SbMenubarSeparator,
  SbMenubarShortcut,
  SbMenubarSub,
  SbMenubarSubContent,
  SbMenubarSubTrigger,
  SbMenubarTrigger,
  SbProvider,
} from '@static-bloom/vue'

const last = ref('none')
const showMinimap = ref(true)
const units = ref('metric')
</script>

<template>
  <SbProvider>
    <div class="grid gap-3">
      <SbMenubar>
        <SbMenubarMenu value="loadout">
          <SbMenubarTrigger>Loadout</SbMenubarTrigger>
          <SbMenubarContent>
            <SbMenubarItem @select="last = 'new loadout'">
              New
              <SbMenubarShortcut>Ctrl+N</SbMenubarShortcut>
            </SbMenubarItem>
            <SbMenubarSub>
              <SbMenubarSubTrigger>Recent</SbMenubarSubTrigger>
              <SbMenubarSubContent>
                <SbMenubarItem @select="last = 'stealth'">Stealth</SbMenubarItem>
                <SbMenubarItem @select="last = 'assault'">Assault</SbMenubarItem>
              </SbMenubarSubContent>
            </SbMenubarSub>
            <SbMenubarSeparator />
            <SbMenubarItem disabled>Share</SbMenubarItem>
          </SbMenubarContent>
        </SbMenubarMenu>
        <SbMenubarMenu value="view">
          <SbMenubarTrigger>View</SbMenubarTrigger>
          <SbMenubarContent>
            <SbMenubarCheckboxItem v-model="showMinimap">Minimap</SbMenubarCheckboxItem>
            <SbMenubarSeparator />
            <SbMenubarLabel>Units</SbMenubarLabel>
            <SbMenubarRadioGroup v-model="units">
              <SbMenubarRadioItem value="metric">Metric</SbMenubarRadioItem>
              <SbMenubarRadioItem value="imperial">Imperial</SbMenubarRadioItem>
            </SbMenubarRadioGroup>
          </SbMenubarContent>
        </SbMenubarMenu>
      </SbMenubar>
      <output class="text-sm text-fg-muted"
        >Last action: {{ last }} · minimap: {{ showMinimap }} · units: {{ units }}</output
      >
    </div>
  </SbProvider>
</template>
