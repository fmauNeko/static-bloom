<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { menu } from '../../../theme/menu'
import { cn } from '../../../utils'

/** Right-aligned key hint inside an item, e.g. `Ctrl+K`. */
export interface SbContextMenuShortcutProps {
  class?: HTMLAttributes['class']
}

const props = defineProps<SbContextMenuShortcutProps>()
</script>

<template>
  <span :class="cn(menu().shortcut(), props.class)"><slot /></span>
</template>
