<script setup lang="ts">
import { ref } from 'vue'
import type { AcceptableValue } from 'reka-ui'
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
} from '../../../src/components/overlays'

const selected = ref('none')
const hud = ref(true)
const flavor = ref<AcceptableValue>('midnight')
</script>

<template>
  <SbMenubar>
    <SbMenubarMenu value="file">
      <SbMenubarTrigger>File</SbMenubarTrigger>
      <SbMenubarContent>
        <SbMenubarItem @select="selected = 'new'"
          >New loadout<SbMenubarShortcut>Ctrl+N</SbMenubarShortcut></SbMenubarItem
        >
        <SbMenubarItem @select="selected = 'open'">Open loadout</SbMenubarItem>
        <SbMenubarSub>
          <SbMenubarSubTrigger>Recent</SbMenubarSubTrigger>
          <SbMenubarSubContent>
            <SbMenubarItem @select="selected = 'netrunner'">Netrunner</SbMenubarItem>
            <SbMenubarItem @select="selected = 'solo'">Solo</SbMenubarItem>
          </SbMenubarSubContent>
        </SbMenubarSub>
        <SbMenubarSeparator />
        <SbMenubarItem intent="danger" @select="selected = 'quit'">Quit</SbMenubarItem>
      </SbMenubarContent>
    </SbMenubarMenu>
    <SbMenubarMenu value="view">
      <SbMenubarTrigger>View</SbMenubarTrigger>
      <SbMenubarContent>
        <SbMenubarCheckboxItem v-model="hud">Show HUD</SbMenubarCheckboxItem>
        <SbMenubarSeparator />
        <SbMenubarLabel>Flavor</SbMenubarLabel>
        <SbMenubarRadioGroup v-model="flavor">
          <SbMenubarRadioItem value="midnight">Midnight</SbMenubarRadioItem>
          <SbMenubarRadioItem value="blackout">Blackout</SbMenubarRadioItem>
        </SbMenubarRadioGroup>
      </SbMenubarContent>
    </SbMenubarMenu>
    <SbMenubarMenu value="help">
      <SbMenubarTrigger>Help</SbMenubarTrigger>
      <SbMenubarContent>
        <SbMenubarItem @select="selected = 'controls'">Controls</SbMenubarItem>
      </SbMenubarContent>
    </SbMenubarMenu>
  </SbMenubar>
  <output aria-label="Selected action">{{ selected }}</output>
  <output aria-label="HUD">{{ hud }}</output>
  <output aria-label="Flavor">{{ flavor }}</output>
</template>
