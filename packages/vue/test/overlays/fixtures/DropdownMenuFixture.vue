<script setup lang="ts">
import { ref } from 'vue'
import type { AcceptableValue } from 'reka-ui'
import {
  SbDropdownMenu,
  SbDropdownMenuCheckboxItem,
  SbDropdownMenuContent,
  SbDropdownMenuGroup,
  SbDropdownMenuItem,
  SbDropdownMenuLabel,
  SbDropdownMenuRadioGroup,
  SbDropdownMenuRadioItem,
  SbDropdownMenuSeparator,
  SbDropdownMenuShortcut,
  SbDropdownMenuSub,
  SbDropdownMenuSubContent,
  SbDropdownMenuSubTrigger,
  SbDropdownMenuTrigger,
} from '../../../src/components/overlays'

const selected = ref('none')
const notify = ref(false)
const difficulty = ref<AcceptableValue>('easy')
</script>

<template>
  <SbDropdownMenu>
    <SbDropdownMenuTrigger>Job actions</SbDropdownMenuTrigger>
    <SbDropdownMenuContent>
      <SbDropdownMenuLabel>Job</SbDropdownMenuLabel>
      <SbDropdownMenuGroup>
        <SbDropdownMenuItem @select="selected = 'accept'"
          >Accept<SbDropdownMenuShortcut>Enter</SbDropdownMenuShortcut></SbDropdownMenuItem
        >
        <SbDropdownMenuItem @select="selected = 'track'">Track on map</SbDropdownMenuItem>
        <SbDropdownMenuItem disabled>Hack terminal</SbDropdownMenuItem>
        <SbDropdownMenuSub>
          <SbDropdownMenuSubTrigger>Share with</SbDropdownMenuSubTrigger>
          <SbDropdownMenuSubContent>
            <SbDropdownMenuItem @select="selected = 'judy'">Judy</SbDropdownMenuItem>
            <SbDropdownMenuItem @select="selected = 'panam'">Panam</SbDropdownMenuItem>
          </SbDropdownMenuSubContent>
        </SbDropdownMenuSub>
      </SbDropdownMenuGroup>
      <SbDropdownMenuSeparator />
      <SbDropdownMenuCheckboxItem v-model="notify">Notify on update</SbDropdownMenuCheckboxItem>
      <SbDropdownMenuSeparator />
      <SbDropdownMenuLabel>Difficulty</SbDropdownMenuLabel>
      <SbDropdownMenuRadioGroup v-model="difficulty">
        <SbDropdownMenuRadioItem value="easy">Easy</SbDropdownMenuRadioItem>
        <SbDropdownMenuRadioItem value="hard">Hard</SbDropdownMenuRadioItem>
      </SbDropdownMenuRadioGroup>
      <SbDropdownMenuSeparator />
      <SbDropdownMenuItem intent="danger" @select="selected = 'abandon'"
        >Abandon</SbDropdownMenuItem
      >
    </SbDropdownMenuContent>
  </SbDropdownMenu>
  <output aria-label="Selected action">{{ selected }}</output>
  <output aria-label="Notify">{{ notify }}</output>
  <output aria-label="Difficulty">{{ difficulty }}</output>
</template>
