<script setup lang="ts">
import { computed, ref, useId, watch } from 'vue'
import { ListboxContent, ListboxFilter, ListboxItem, ListboxRoot } from 'reka-ui'
import { button } from '../../../theme/button'
import { commandPalette } from '../../../theme/command-palette'
import { menu } from '../../../theme/menu'
import { listboxFilter } from '../../../theme/listbox'
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../utils'

import type { SbOption } from '../../../types'
import SbDialog from '../dialog/SbDialog.vue'
import SbDialogBody from '../dialog/SbDialogBody.vue'
import SbDialogContent from '../dialog/SbDialogContent.vue'
import SbDialogDescription from '../dialog/SbDialogDescription.vue'
import SbDialogHeader from '../dialog/SbDialogHeader.vue'
import SbDialogTitle from '../dialog/SbDialogTitle.vue'
import SbDialogTrigger from '../dialog/SbDialogTrigger.vue'

export interface SbCommand extends SbOption {
  /** Extra words that match the command in the search field. */
  readonly keywords?: readonly string[]
}

export interface SbCommandPaletteProps {
  readonly class?: HTMLAttributes['class']
  readonly commands: readonly SbCommand[]
  /** @default 'Command palette' */
  readonly title?: string
  /** @default 'Search for a command to run.' */
  readonly description?: string
  /** Renders an outline trigger button with this label (or use the `trigger` slot). */
  readonly triggerLabel?: string
  /** @default 'Search commands' */
  readonly searchLabel?: string
  /** @default 'No matching commands' */
  readonly emptyText?: string
}

const props = withDefaults(defineProps<SbCommandPaletteProps>(), {
  title: 'Command palette',
  description: 'Search for a command to run.',
  searchLabel: 'Search commands',
  emptyText: 'No matching commands',
})
const open = defineModel<boolean>('open', { default: false })
const emit = defineEmits<{ select: [value: string] }>()
const query = ref('')
const resultsId = useId()
const ui = commandPalette()
const item = menu().item()
const matches = computed(() => {
  const words = query.value.toLocaleLowerCase().trim().split(/\s+/)
  return props.commands.filter((command) => {
    const text = [command.label, ...(command.keywords ?? [])].join(' ').toLocaleLowerCase()
    return words.every((word) => text.includes(word))
  })
})
watch(open, (value) => {
  if (!value) query.value = ''
})
function choose(value: string) {
  open.value = false
  emit('select', value)
}
</script>

<template>
  <SbDialog v-model:open="open">
    <SbDialogTrigger
      v-if="$slots['trigger'] || triggerLabel"
      :class="button({ variant: 'outline', intent: 'neutral' })"
    >
      <slot name="trigger">{{ triggerLabel }}</slot>
    </SbDialogTrigger>
    <SbDialogContent>
      <SbDialogHeader>
        <SbDialogTitle>{{ title }}</SbDialogTitle>
        <SbDialogDescription>{{ description }}</SbDialogDescription>
      </SbDialogHeader>
      <SbDialogBody>
        <ListboxRoot :class="cn(ui.root(), props.class)" highlight-on-hover>
          <ListboxFilter
            v-model="query"
            role="combobox"
            :aria-label="searchLabel"
            :placeholder="searchLabel"
            :aria-controls="resultsId"
            aria-expanded="true"
            aria-autocomplete="list"
            :class="[listboxFilter(), ui.input()]"
          />
          <ListboxContent :id="resultsId" :aria-label="title" :class="ui.results()">
            <ListboxItem
              v-for="command in matches"
              :key="command.value"
              :value="command.value"
              :disabled="command.disabled"
              :class="item"
              @select="choose(command.value)"
            >
              {{ command.label }}
            </ListboxItem>
          </ListboxContent>
          <p v-if="!matches.length" role="status" :class="ui.empty()">{{ emptyText }}</p>
        </ListboxRoot>
      </SbDialogBody>
    </SbDialogContent>
  </SbDialog>
</template>
