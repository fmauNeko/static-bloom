<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../utils'
import { navbar } from '../../../theme/navbar'
export interface SbNavbarProps {
  class?: HTMLAttributes['class']
  label?: string
}
const props = withDefaults(defineProps<SbNavbarProps>(), { label: 'Main navigation' })
</script>
<template>
  <nav :aria-label="label" :class="cn(navbar().root(), props.class)">
    <slot name="brand" />
    <div :class="navbar().links()"><slot /></div>
    <slot name="actions" />
  </nav>
</template>
