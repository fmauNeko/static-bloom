<script setup lang="ts">
import { ref } from 'vue'
import {
  SbContextMenu,
  SbContextMenuCheckboxItem,
  SbContextMenuContent,
  SbContextMenuItem,
  SbContextMenuLabel,
  SbContextMenuSeparator,
  SbContextMenuShortcut,
  SbContextMenuSub,
  SbContextMenuSubContent,
  SbContextMenuSubTrigger,
  SbContextMenuTrigger,
  SbProvider,
} from '@static-bloom/vue'

const last = ref('none')
const favorite = ref(false)
</script>

<template>
  <SbProvider>
    <div class="grid w-full max-w-md gap-3">
      <SbContextMenu>
        <SbContextMenuTrigger
          class="flex h-28 items-center justify-center rounded-lg border border-dashed border-line-strong text-sm text-fg-muted"
        >
          Right-click this inventory slot
        </SbContextMenuTrigger>
        <SbContextMenuContent>
          <SbContextMenuLabel>Medkit</SbContextMenuLabel>
          <SbContextMenuItem @select="last = 'used'">
            Use
            <SbContextMenuShortcut>E</SbContextMenuShortcut>
          </SbContextMenuItem>
          <SbContextMenuSub>
            <SbContextMenuSubTrigger>Move to</SbContextMenuSubTrigger>
            <SbContextMenuSubContent>
              <SbContextMenuItem @select="last = 'moved to stash'">Stash</SbContextMenuItem>
              <SbContextMenuItem @select="last = 'moved to vehicle'"
                >Vehicle trunk</SbContextMenuItem
              >
            </SbContextMenuSubContent>
          </SbContextMenuSub>
          <SbContextMenuSeparator />
          <SbContextMenuCheckboxItem v-model="favorite">Favorite</SbContextMenuCheckboxItem>
          <SbContextMenuSeparator />
          <SbContextMenuItem intent="danger" @select="last = 'dropped'">Drop</SbContextMenuItem>
        </SbContextMenuContent>
      </SbContextMenu>
      <output class="text-sm text-fg-muted"
        >Last action: {{ last }} · favorite: {{ favorite }}</output
      >
    </div>
  </SbProvider>
</template>
