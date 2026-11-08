<script setup lang="ts">
import { ref } from 'vue'
import type { AcceptableValue } from 'reka-ui'
import {
  SbContextMenu,
  SbContextMenuCheckboxItem,
  SbContextMenuContent,
  SbContextMenuItem,
  SbContextMenuLabel,
  SbContextMenuRadioGroup,
  SbContextMenuRadioItem,
  SbContextMenuSeparator,
  SbContextMenuShortcut,
  SbContextMenuSub,
  SbContextMenuSubContent,
  SbContextMenuSubTrigger,
  SbContextMenuTrigger,
} from '../../../src/components/overlays'

const selected = ref('none')
const junk = ref(false)
const sort = ref<AcceptableValue>('name')
</script>

<template>
  <SbContextMenu>
    <SbContextMenuTrigger style="display: block; width: 288px; height: 160px; margin: 24px">
      Mantis blades. Right-click for options.
    </SbContextMenuTrigger>
    <SbContextMenuContent>
      <SbContextMenuLabel>Mantis blades</SbContextMenuLabel>
      <SbContextMenuItem @select="selected = 'equip'"
        >Equip<SbContextMenuShortcut>E</SbContextMenuShortcut></SbContextMenuItem
      >
      <SbContextMenuItem @select="selected = 'inspect'">Inspect</SbContextMenuItem>
      <SbContextMenuSub>
        <SbContextMenuSubTrigger>Move to</SbContextMenuSubTrigger>
        <SbContextMenuSubContent>
          <SbContextMenuItem @select="selected = 'stash'">Stash</SbContextMenuItem>
          <SbContextMenuItem @select="selected = 'trunk'">Vehicle trunk</SbContextMenuItem>
        </SbContextMenuSubContent>
      </SbContextMenuSub>
      <SbContextMenuSeparator />
      <SbContextMenuCheckboxItem v-model="junk">Mark as junk</SbContextMenuCheckboxItem>
      <SbContextMenuRadioGroup v-model="sort">
        <SbContextMenuRadioItem value="name">Sort by name</SbContextMenuRadioItem>
        <SbContextMenuRadioItem value="value">Sort by value</SbContextMenuRadioItem>
      </SbContextMenuRadioGroup>
      <SbContextMenuSeparator />
      <SbContextMenuItem intent="danger" @select="selected = 'discard'">Discard</SbContextMenuItem>
    </SbContextMenuContent>
  </SbContextMenu>
  <output aria-label="Selected action">{{ selected }}</output>
  <output aria-label="Junk">{{ junk }}</output>
  <output aria-label="Sort">{{ sort }}</output>
</template>
