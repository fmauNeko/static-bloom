<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { ListFilter, Navigation } from '@lucide/vue'
import {
  SbAlertDialog,
  SbAlertDialogAction,
  SbAlertDialogCancel,
  SbAlertDialogContent,
  SbAlertDialogDescription,
  SbAlertDialogFooter,
  SbAlertDialogHeader,
  SbAlertDialogTitle,
  SbBadge,
  SbButton,
  SbCard,
  SbDropdownMenu,
  SbDropdownMenuCheckboxItem,
  SbDropdownMenuContent,
  SbDropdownMenuItem,
  SbDropdownMenuLabel,
  SbDropdownMenuRadioGroup,
  SbDropdownMenuRadioItem,
  SbDropdownMenuSeparator,
  SbDropdownMenuTrigger,
  SbPagination,
  SbPaginationEllipsis,
  SbPaginationList,
  SbPaginationListItem,
  SbPaginationNext,
  SbPaginationPrev,
  SbTable,
  SbTableBody,
  SbTableCell,
  SbTableHead,
  SbTableHeader,
  SbTableRow,
} from '@static-bloom/vue'
import JobDetailsDialog from '../components/JobDetailsDialog.vue'
import { abandonJob, activeJob, riskIntent } from '../contracts'
import { jobs, jobTypes, type Job, type JobType, type Risk } from '../data'
import { formatCredits, formatDistance, game } from '../game'

const perPage = 6
const risks = ['low', 'medium', 'high'] as const satisfies readonly Risk[]
type RiskFilter = Risk | 'any'
type PayoutSort = 'none' | 'descending' | 'ascending'

const shownTypes = ref<JobType[]>(jobTypes.map((type) => type.id))
const riskFilter = ref<RiskFilter>('any')
const payoutSort = ref<PayoutSort>('none')
const page = ref(1)
const selected = ref<Job>()
const detailsOpen = ref(false)
const abandonOpen = ref(false)

const filtered = computed(() => {
  const matching = jobs.filter(
    (job) =>
      shownTypes.value.includes(job.type) &&
      (riskFilter.value === 'any' || job.risk === riskFilter.value),
  )
  if (payoutSort.value === 'none') return matching
  const direction = payoutSort.value === 'ascending' ? 1 : -1
  return [...matching].sort((a, b) => (a.payout - b.payout) * direction)
})
const pageJobs = computed(() =>
  filtered.value.slice((page.value - 1) * perPage, page.value * perPage),
)
const activeFilterCount = computed(
  () => jobTypes.length - shownTypes.value.length + (riskFilter.value === 'any' ? 0 : 1),
)
const range = computed(() => {
  const first = (page.value - 1) * perPage + 1
  return `${first}-${Math.min(filtered.value.length, first + perPage - 1)} of ${filtered.value.length}`
})

watch([shownTypes, riskFilter, payoutSort], () => {
  page.value = 1
})

const typeLabel = (type: JobType): string =>
  jobTypes.find((entry) => entry.id === type)?.label ?? type

function setTypeShown(type: JobType, shown: unknown): void {
  const others = shownTypes.value.filter((entry) => entry !== type)
  shownTypes.value = shown === true ? [...others, type] : others
}

function onRisk(value: unknown): void {
  riskFilter.value = risks.find((risk) => risk === value) ?? 'any'
}

function resetFilters(): void {
  shownTypes.value = jobTypes.map((type) => type.id)
  riskFilter.value = 'any'
}

function cyclePayoutSort(): void {
  const order: readonly PayoutSort[] = ['none', 'descending', 'ascending']
  payoutSort.value = order[(order.indexOf(payoutSort.value) + 1) % order.length] ?? 'none'
}

function showDetails(job: Job): void {
  selected.value = job
  detailsOpen.value = true
}

function requestAbandon(): void {
  if (game.settings.confirmAbandon) abandonOpen.value = true
  else abandonJob()
}
</script>

<template>
  <div class="flex h-full min-h-0 flex-col gap-4">
    <SbCard
      v-if="activeJob"
      variant="flat"
      class="flex-row flex-wrap items-center gap-x-6 gap-y-3 px-5 py-4"
    >
      <div class="min-w-0 flex-1">
        <p class="font-mono text-xs uppercase tracking-widest text-primary">Active contract</p>
        <p class="mt-1 truncate font-display text-lg font-semibold text-fg">
          {{ activeJob.title }}
        </p>
        <p class="text-sm text-fg-muted">{{ activeJob.client }} · {{ activeJob.district }}</p>
      </div>
      <SbBadge intent="info"
        ><Navigation aria-hidden="true" />{{ formatDistance(activeJob.distanceKm) }}</SbBadge
      >
      <SbButton variant="outline" intent="danger" size="sm" @click="requestAbandon"
        >Abandon</SbButton
      >
    </SbCard>

    <div class="flex flex-wrap items-center gap-x-4 gap-y-2">
      <h2 class="font-display text-2xl font-semibold tracking-tight text-fg">Job board</h2>
      <span class="font-mono text-sm tabular-nums text-fg-muted"
        >{{ filtered.length }} contracts</span
      >
      <SbDropdownMenu>
        <SbDropdownMenuTrigger as-child>
          <SbButton variant="outline" intent="neutral" size="sm" class="ms-auto">
            <ListFilter aria-hidden="true" />
            Filters
            <SbBadge
              v-if="activeFilterCount > 0"
              size="sm"
              variant="solid"
              :aria-label="`${activeFilterCount} active`"
              >{{ activeFilterCount }}</SbBadge
            >
          </SbButton>
        </SbDropdownMenuTrigger>
        <SbDropdownMenuContent align="end" class="w-56">
          <SbDropdownMenuLabel>Contract type</SbDropdownMenuLabel>
          <SbDropdownMenuCheckboxItem
            v-for="type in jobTypes"
            :key="type.id"
            :model-value="shownTypes.includes(type.id)"
            @update:model-value="setTypeShown(type.id, $event)"
            @select.prevent
          >
            {{ type.label }}
          </SbDropdownMenuCheckboxItem>
          <SbDropdownMenuSeparator />
          <SbDropdownMenuLabel>Risk</SbDropdownMenuLabel>
          <SbDropdownMenuRadioGroup :model-value="riskFilter" @update:model-value="onRisk">
            <SbDropdownMenuRadioItem value="any" @select.prevent>Any risk</SbDropdownMenuRadioItem>
            <SbDropdownMenuRadioItem
              v-for="risk in risks"
              :key="risk"
              :value="risk"
              class="capitalize"
              @select.prevent
              >{{ risk }}</SbDropdownMenuRadioItem
            >
          </SbDropdownMenuRadioGroup>
          <SbDropdownMenuSeparator />
          <SbDropdownMenuItem :disabled="activeFilterCount === 0" @select="resetFilters"
            >Reset filters</SbDropdownMenuItem
          >
        </SbDropdownMenuContent>
      </SbDropdownMenu>
    </div>

    <SbCard class="min-h-0 shrink overflow-y-auto">
      <SbTable hover>
        <SbTableHeader>
          <SbTableRow>
            <SbTableHead>Contract</SbTableHead>
            <SbTableHead>Type</SbTableHead>
            <SbTableHead>District</SbTableHead>
            <SbTableHead class="text-end">Distance</SbTableHead>
            <SbTableHead>Risk</SbTableHead>
            <SbTableHead :sort="payoutSort" class="text-end">
              <button
                type="button"
                class="cursor-pointer uppercase tracking-widest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                @click="cyclePayoutSort"
              >
                Payout
              </button>
            </SbTableHead>
            <SbTableHead><span class="sr-only">Actions</span></SbTableHead>
          </SbTableRow>
        </SbTableHeader>
        <SbTableBody>
          <SbTableRow
            v-for="job in pageJobs"
            :key="job.id"
            class="cursor-pointer"
            @click="showDetails(job)"
          >
            <SbTableCell>
              <span class="flex items-center gap-2 font-medium text-fg">
                {{ job.title }}
                <SbBadge v-if="job.id === game.activeJobId" size="sm" variant="solid"
                  >Active</SbBadge
                >
              </span>
              <span class="block font-mono text-xs text-fg-subtle"
                >{{ job.id }} · {{ job.client }}</span
              >
            </SbTableCell>
            <SbTableCell
              ><SbBadge intent="neutral" variant="outline">{{
                typeLabel(job.type)
              }}</SbBadge></SbTableCell
            >
            <SbTableCell class="text-fg-muted">{{ job.district }}</SbTableCell>
            <SbTableCell class="text-end font-mono tabular-nums text-fg-muted">{{
              formatDistance(job.distanceKm)
            }}</SbTableCell>
            <SbTableCell
              ><SbBadge :intent="riskIntent[job.risk]" class="capitalize">{{
                job.risk
              }}</SbBadge></SbTableCell
            >
            <SbTableCell class="text-end font-mono tabular-nums text-fg">{{
              formatCredits(job.payout)
            }}</SbTableCell>
            <SbTableCell class="text-end">
              <SbButton
                variant="ghost"
                intent="neutral"
                size="sm"
                :aria-label="`Details: ${job.title}`"
                @click.stop="showDetails(job)"
                >Details</SbButton
              >
            </SbTableCell>
          </SbTableRow>
          <SbTableRow v-if="pageJobs.length === 0">
            <SbTableCell :colspan="7" class="py-10 text-center text-fg-muted">
              No contracts match these filters.
              <SbButton variant="link" size="sm" class="ms-2" @click="resetFilters"
                >Reset filters</SbButton
              >
            </SbTableCell>
          </SbTableRow>
        </SbTableBody>
      </SbTable>
    </SbCard>

    <div class="flex flex-wrap items-center justify-between gap-3 pb-1">
      <p class="font-mono text-sm tabular-nums text-fg-muted">
        {{ filtered.length > 0 ? range : 'No results' }}
      </p>
      <SbPagination
        v-model:page="page"
        :total="filtered.length"
        :items-per-page="perPage"
        :sibling-count="1"
        show-edges
        aria-label="Job board pages"
      >
        <SbPaginationList v-slot="{ items }">
          <SbPaginationPrev />
          <template v-for="(item, index) in items" :key="index">
            <SbPaginationListItem v-if="item.type === 'page'" :value="item.value" />
            <SbPaginationEllipsis v-else />
          </template>
          <SbPaginationNext />
        </SbPaginationList>
      </SbPagination>
    </div>

    <JobDetailsDialog v-model:open="detailsOpen" :job="selected" @abandon="requestAbandon" />

    <SbAlertDialog v-model:open="abandonOpen">
      <SbAlertDialogContent v-if="activeJob" intent="danger">
        <SbAlertDialogHeader>
          <SbAlertDialogTitle>Abandon "{{ activeJob.title }}"?</SbAlertDialogTitle>
          <SbAlertDialogDescription>
            The {{ formatCredits(activeJob.payout) }} credit payout is lost, and
            {{ activeJob.client }} offers no more work tonight.
          </SbAlertDialogDescription>
        </SbAlertDialogHeader>
        <SbAlertDialogFooter>
          <SbAlertDialogCancel>Keep contract</SbAlertDialogCancel>
          <SbAlertDialogAction intent="danger" @click="abandonJob">Abandon</SbAlertDialogAction>
        </SbAlertDialogFooter>
      </SbAlertDialogContent>
    </SbAlertDialog>
  </div>
</template>
