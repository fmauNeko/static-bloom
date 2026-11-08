import { computed, shallowRef, type Component, type ComputedRef } from 'vue'
import type { ToastVariants } from '../../../theme/toast'

export type SbToastIntent = NonNullable<ToastVariants['intent']>

export interface SbToastAction {
  /** Visible label; also the text announced to screen readers. */
  label: string
  /** Runs when the action is pressed; the toast closes afterwards. */
  onClick: () => void
}

export interface SbToastOptions {
  title: string
  description?: string
  /** @default 'primary' */
  intent?: SbToastIntent
  /** Visible time in ms (provider default when omitted). Use `0` to keep it until dismissed. */
  duration?: number
  action?: SbToastAction
  /** Leading icon; defaults to one matching the intent (info, success, warning, danger). */
  icon?: Component
}

export interface SbToastItem extends SbToastOptions {
  readonly id: string
  readonly open: boolean
}

/** Delay between a toast closing and its removal from the queue (longer than the exit animation). */
const REMOVE_DELAY_MS = 600

const queue = shallowRef<readonly SbToastItem[]>([])
let nextId = 0
let mountedToasters = 0

function patch(id: string | undefined, change: Partial<SbToastItem>): void {
  queue.value = queue.value.map((item) =>
    id === undefined || item.id === id ? { ...item, ...change } : item,
  )
}

function scheduleRemoval(ids: readonly string[]): void {
  setTimeout(() => {
    queue.value = queue.value.filter((item) => item.open || !ids.includes(item.id))
  }, REMOVE_DELAY_MS)
}

function setOpen(id: string, open: boolean): void {
  patch(id, { open })
  if (!open) scheduleRemoval([id])
}

function dismiss(id?: string): void {
  const closing = queue.value
    .filter((item) => item.open && (id === undefined || item.id === id))
    .map((item) => item.id)
  if (closing.length === 0) return
  for (const closingId of closing) patch(closingId, { open: false })
  scheduleRemoval(closing)
}

function toast(options: SbToastOptions): string {
  const id = `sb-toast-${++nextId}`
  queue.value = [...queue.value, { ...options, id, open: true }]
  return id
}

/** Internal bookkeeping used by `SbToaster`; not part of the public API. */
export const toastStore = {
  items: computed(() => queue.value),
  setOpen,
  attach(): void {
    mountedToasters += 1
  },
  /** The queue is dropped with the last toaster so toasts never outlive their viewport. */
  detach(): void {
    mountedToasters -= 1
    if (mountedToasters === 0) queue.value = []
  },
}

export interface UseToastReturn {
  /** Queues a toast and returns its id. */
  toast: (options: SbToastOptions) => string
  /** Closes the toast with that id, or every toast when called without one. */
  dismiss: (id?: string) => void
  /** Live queue, including toasts that are playing their exit animation (`open: false`). */
  toasts: ComputedRef<readonly SbToastItem[]>
}

export function useToast(): UseToastReturn {
  return { toast, dismiss, toasts: toastStore.items }
}
