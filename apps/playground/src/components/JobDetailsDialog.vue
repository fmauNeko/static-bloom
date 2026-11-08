<script setup lang="ts">
import { computed } from 'vue'
import {
  SbAlert,
  SbAlertDescription,
  SbBadge,
  SbButton,
  SbDialog,
  SbDialogBody,
  SbDialogClose,
  SbDialogContent,
  SbDialogDescription,
  SbDialogFooter,
  SbDialogHeader,
  SbDialogTitle,
  SbNeonText,
} from '@static-bloom/vue'
import { acceptJob, activeJob, riskIntent } from '../contracts'
import { jobTypes, type Job } from '../data'
import { focusAutofocusTarget } from '../focus'
import { formatCredits, formatDistance } from '../game'

const props = defineProps<{ readonly job: Job | undefined }>()
const emit = defineEmits<{ abandon: [] }>()
const open = defineModel<boolean>('open', { required: true })

const isActive = computed(() => props.job !== undefined && activeJob.value?.id === props.job.id)
const blockedBy = computed(() => (isActive.value ? undefined : activeJob.value))
const typeLabel = computed(() => jobTypes.find((type) => type.id === props.job?.type)?.label ?? '')

function accept(job: Job): void {
  acceptJob(job)
  open.value = false
}

function abandon(): void {
  open.value = false
  emit('abandon')
}
</script>

<template>
  <SbDialog v-model:open="open">
    <SbDialogContent v-if="job" size="md" @open-auto-focus="focusAutofocusTarget">
      <SbDialogHeader>
        <SbDialogTitle>{{ job.title }}</SbDialogTitle>
        <SbDialogDescription
          >{{ job.id }} · {{ job.client }} · {{ job.district }}</SbDialogDescription
        >
      </SbDialogHeader>
      <SbDialogBody class="grid gap-5">
        <p class="text-fg-muted">{{ job.brief }}</p>
        <dl class="grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4">
          <div class="grid gap-1">
            <dt class="font-mono text-xs uppercase tracking-widest text-fg-subtle">Type</dt>
            <dd class="text-sm text-fg">{{ typeLabel }}</dd>
          </div>
          <div class="grid gap-1">
            <dt class="font-mono text-xs uppercase tracking-widest text-fg-subtle">Risk</dt>
            <dd>
              <SbBadge :intent="riskIntent[job.risk]" class="capitalize">{{ job.risk }}</SbBadge>
            </dd>
          </div>
          <div class="grid gap-1">
            <dt class="font-mono text-xs uppercase tracking-widest text-fg-subtle">Distance</dt>
            <dd class="font-mono text-sm tabular-nums text-fg">
              {{ formatDistance(job.distanceKm) }}
            </dd>
          </div>
          <div class="grid gap-1">
            <dt class="font-mono text-xs uppercase tracking-widest text-fg-subtle">Payout</dt>
            <dd>
              <SbNeonText intent="success" class="text-lg font-semibold tabular-nums">{{
                formatCredits(job.payout)
              }}</SbNeonText>
            </dd>
          </div>
        </dl>
        <SbAlert v-if="blockedBy" intent="warning">
          <SbAlertDescription
            >You are on "{{ blockedBy.title }}". Finish or abandon it before you take another
            contract.</SbAlertDescription
          >
        </SbAlert>
      </SbDialogBody>
      <SbDialogFooter>
        <SbDialogClose as-child
          ><SbButton variant="ghost" intent="neutral">Close</SbButton></SbDialogClose
        >
        <SbButton v-if="isActive" variant="outline" intent="danger" @click="abandon"
          >Abandon contract</SbButton
        >
        <SbButton v-else data-autofocus :disabled="blockedBy !== undefined" @click="accept(job)"
          >Accept contract</SbButton
        >
      </SbDialogFooter>
    </SbDialogContent>
  </SbDialog>
</template>
