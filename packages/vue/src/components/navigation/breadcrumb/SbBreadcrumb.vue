<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { Primitive, useForwardProps, type PrimitiveProps } from 'reka-ui'
import { cn } from '../../../utils'
import { breadcrumb } from '../../../theme/breadcrumb'
import SbBreadcrumbList from './SbBreadcrumbList.vue'
import SbBreadcrumbItem from './SbBreadcrumbItem.vue'
import SbBreadcrumbLink from './SbBreadcrumbLink.vue'
import SbBreadcrumbPage from './SbBreadcrumbPage.vue'
import SbBreadcrumbSeparator from './SbBreadcrumbSeparator.vue'
export interface SbBreadcrumbEntry {
  readonly label: string
  readonly href?: string
}
export interface SbBreadcrumbProps extends PrimitiveProps {
  class?: HTMLAttributes['class']
  label?: string
  /** Renders the trail from data; the last entry is the current page. */
  items?: readonly SbBreadcrumbEntry[]
}
const props = withDefaults(defineProps<SbBreadcrumbProps>(), { as: 'nav', label: 'Breadcrumb' })
const forwarded = useForwardProps(reactiveOmit(props, 'class', 'label', 'items'))
</script>
<template>
  <Primitive v-bind="forwarded" :aria-label="label" :class="cn(breadcrumb().root(), props.class)">
    <SbBreadcrumbList v-if="items">
      <template v-for="(item, index) in items" :key="index">
        <SbBreadcrumbSeparator v-if="index > 0" />
        <SbBreadcrumbItem>
          <SbBreadcrumbPage v-if="index === items.length - 1">{{ item.label }}</SbBreadcrumbPage>
          <SbBreadcrumbLink v-else-if="item.href" :href="item.href">{{
            item.label
          }}</SbBreadcrumbLink>
          <span v-else>{{ item.label }}</span>
        </SbBreadcrumbItem>
      </template>
    </SbBreadcrumbList>
    <slot v-else />
  </Primitive>
</template>
