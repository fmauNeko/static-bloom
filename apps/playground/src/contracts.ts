import { computed } from 'vue'
import { jobs, type Job, type Risk } from './data'
import { formatCredits, game, idleObjective, notify } from './game'
import { emitToLua } from './open77'

export const activeJob = computed(() => jobs.find((job) => job.id === game.activeJobId))

export const riskIntent = {
  low: 'success',
  medium: 'warning',
  high: 'danger',
} as const satisfies Record<Risk, 'success' | 'warning' | 'danger'>

export function acceptJob(job: Job): void {
  if (game.activeJobId !== null) return
  game.activeJobId = job.id
  game.objective = {
    title: job.title,
    detail: `${job.client} · ${job.district}`,
    distanceKm: job.distanceKm,
  }
  notify({
    title: 'Contract accepted',
    description: `${job.title}. ${formatCredits(job.payout)} credits on completion.`,
    intent: 'success',
  })
  emitToLua('job:accept', { id: job.id })
}

export function abandonJob(): void {
  const job = activeJob.value
  if (job === undefined) return
  game.activeJobId = null
  game.objective = { ...idleObjective }
  notify({
    title: 'Contract abandoned',
    description: `${job.client} will not forget this.`,
    intent: 'warning',
  })
  emitToLua('job:abandon', { id: job.id })
}
