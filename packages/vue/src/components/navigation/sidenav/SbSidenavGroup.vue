<script setup lang="ts">
import { type HTMLAttributes, useId } from 'vue'
import { cn } from '../../../utils'
import { sidenav } from '../../../theme/sidenav'
export interface SbSidenavGroupProps {
  class?: HTMLAttributes['class']
  /** Visible heading that names the group. */
  label: string
}
const props = defineProps<SbSidenavGroupProps>()
const labelId = useId()
</script>
<template>
  <div role="group" :aria-labelledby="labelId" :class="cn(sidenav().group(), props.class)">
    <span :id="labelId" :class="sidenav().groupLabel()">{{ label }}</span>
    <slot />
  </div>
</template>
