<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  SbPagination,
  SbPaginationEllipsis,
  SbPaginationFirst,
  SbPaginationLast,
  SbPaginationList,
  SbPaginationListItem,
  SbPaginationNext,
  SbPaginationPrev,
  SbProvider,
} from '@static-bloom/vue'

const jobs = Array.from({ length: 48 }, (_, index) => `Job ${String(index + 1).padStart(2, '0')}`)
const page = ref(1)
const perPage = 4
const visible = computed(() => jobs.slice((page.value - 1) * perPage, page.value * perPage))
</script>

<template>
  <SbProvider>
    <div class="grid w-full max-w-lg gap-4">
      <ul class="m-0 grid list-none gap-1 p-0 text-sm text-fg-muted">
        <li v-for="job in visible" :key="job">{{ job }}</li>
      </ul>
      <SbPagination
        v-model:page="page"
        :total="jobs.length"
        :items-per-page="perPage"
        :sibling-count="1"
        show-edges
      >
        <SbPaginationList v-slot="{ items }">
          <SbPaginationFirst />
          <SbPaginationPrev />
          <template v-for="(item, index) in items" :key="index">
            <SbPaginationListItem v-if="item.type === 'page'" :value="item.value" />
            <SbPaginationEllipsis v-else />
          </template>
          <SbPaginationNext />
          <SbPaginationLast />
        </SbPaginationList>
      </SbPagination>
    </div>
  </SbProvider>
</template>
