<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../utils'
import { sidenav } from '../../../theme/sidenav'
import SbSidenavList from './SbSidenavList.vue'
import SbSidenavItem from './SbSidenavItem.vue'
import SbSidenavLink from './SbSidenavLink.vue'
export interface SbSidenavEntry {
  readonly href: string
  readonly label: string
  readonly current?: boolean
}
export interface SbSidenavProps {
  class?: HTMLAttributes['class']
  label: string
  /** Renders one link per entry; without it the default slot holds lists and groups. */
  items?: readonly SbSidenavEntry[]
}
const props = defineProps<SbSidenavProps>()
</script>
<template>
  <nav :aria-label="label" :class="cn(sidenav().root(), props.class)">
    <SbSidenavList v-if="items">
      <SbSidenavItem v-for="item in items" :key="item.href">
        <SbSidenavLink :href="item.href" :current="item.current">{{ item.label }}</SbSidenavLink>
      </SbSidenavItem>
    </SbSidenavList>
    <slot v-else />
  </nav>
</template>
