<script setup lang="ts">
import { ref } from 'vue'
import {
  SbButton,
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
  SbProvider,
} from '@static-bloom/vue'

const last = ref('none')
const tracked = ref(true)
const priority = ref('normal')
</script>

<template>
  <SbProvider>
    <div class="flex flex-wrap items-center gap-4">
      <SbDropdownMenu>
        <SbDropdownMenuTrigger as-child>
          <SbButton variant="outline">Job actions</SbButton>
        </SbDropdownMenuTrigger>
        <SbDropdownMenuContent>
          <SbDropdownMenuLabel>Courier run</SbDropdownMenuLabel>
          <SbDropdownMenuGroup>
            <SbDropdownMenuItem @select="last = 'accepted'">
              Accept
              <SbDropdownMenuShortcut>Enter</SbDropdownMenuShortcut>
            </SbDropdownMenuItem>
            <SbDropdownMenuItem disabled>Hire backup</SbDropdownMenuItem>
            <SbDropdownMenuSub>
              <SbDropdownMenuSubTrigger>Share with</SbDropdownMenuSubTrigger>
              <SbDropdownMenuSubContent>
                <SbDropdownMenuItem @select="last = 'shared with crew'">Crew</SbDropdownMenuItem>
                <SbDropdownMenuItem @select="last = 'shared with fixer'">Fixer</SbDropdownMenuItem>
              </SbDropdownMenuSubContent>
            </SbDropdownMenuSub>
          </SbDropdownMenuGroup>
          <SbDropdownMenuSeparator />
          <SbDropdownMenuCheckboxItem v-model="tracked">Track on map</SbDropdownMenuCheckboxItem>
          <SbDropdownMenuSeparator />
          <SbDropdownMenuLabel>Priority</SbDropdownMenuLabel>
          <SbDropdownMenuRadioGroup v-model="priority">
            <SbDropdownMenuRadioItem value="normal">Normal</SbDropdownMenuRadioItem>
            <SbDropdownMenuRadioItem value="urgent">Urgent</SbDropdownMenuRadioItem>
          </SbDropdownMenuRadioGroup>
          <SbDropdownMenuSeparator />
          <SbDropdownMenuItem intent="danger" @select="last = 'abandoned'"
            >Abandon</SbDropdownMenuItem
          >
        </SbDropdownMenuContent>
      </SbDropdownMenu>
      <output class="text-sm text-fg-muted"
        >Last action: {{ last }} · tracked: {{ tracked }} · priority: {{ priority }}</output
      >
    </div>
  </SbProvider>
</template>
