/**
 * Boundary parsing for the payloads `client.lua` sends. Lua tables arrive as untyped JSON, so
 * every field is checked once here; the rest of the app only sees typed values.
 */
import type { SbToastIntent, SbToastOptions } from '@static-bloom/vue'
import {
  game,
  isScreenId,
  vitalKeys,
  type MenuScreenId,
  type Objective,
  type ScreenId,
  type Vitals,
} from './game'

export interface HudPatch {
  vitals?: Partial<Vitals>
  credits?: number
  zone?: string
  wanted?: number
  objective?: Objective
  bindings?: Partial<Record<ScreenId, string>>
}

const toastIntents: readonly SbToastIntent[] = [
  'primary',
  'secondary',
  'neutral',
  'info',
  'success',
  'warning',
  'danger',
]

function isRecord(value: unknown): value is object {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function field(source: object, key: string): unknown {
  return Reflect.get(source, key)
}

function finite(value: unknown): number | undefined {
  return typeof value === 'number' && Number.isFinite(value) ? value : undefined
}

function text(value: unknown, maxLength: number): string | undefined {
  return typeof value === 'string' && value.trim() !== ''
    ? value.trim().slice(0, maxLength)
    : undefined
}

function parseObjective(value: unknown): Objective | undefined {
  if (!isRecord(value)) return undefined
  const title = text(field(value, 'title'), 96)
  const distanceKm = finite(field(value, 'distanceKm'))
  if (title === undefined || distanceKm === undefined) return undefined
  return {
    title,
    detail: text(field(value, 'detail'), 160) ?? '',
    distanceKm: Math.max(0, distanceKm),
  }
}

function parseBindings(value: unknown): Partial<Record<ScreenId, string>> | undefined {
  if (!isRecord(value)) return undefined
  const bindings: Partial<Record<ScreenId, string>> = {}
  for (const [screen, key] of Object.entries(value)) {
    const label = text(key, 16)
    if (isScreenId(screen) && label !== undefined) bindings[screen] = label
  }
  return Object.keys(bindings).length > 0 ? bindings : undefined
}

/** `hud:state`: any subset of `{ health, stamina, armor, heat, credits, zone, wanted, objective, bindings }`. */
export function parseHudState(payload: unknown): HudPatch {
  if (!isRecord(payload)) return {}
  const patch: HudPatch = {}
  const vitals: Partial<Vitals> = {}
  for (const key of vitalKeys) {
    const value = finite(field(payload, key))
    if (value !== undefined) vitals[key] = Math.min(100, Math.max(0, Math.round(value)))
  }
  if (Object.keys(vitals).length > 0) patch.vitals = vitals
  const credits = finite(field(payload, 'credits'))
  if (credits !== undefined) patch.credits = Math.max(0, Math.floor(credits))
  const zone = text(field(payload, 'zone'), 48)
  if (zone !== undefined) patch.zone = zone
  const wanted = finite(field(payload, 'wanted'))
  if (wanted !== undefined) patch.wanted = Math.min(5, Math.max(0, Math.round(wanted)))
  const objective = parseObjective(field(payload, 'objective'))
  if (objective !== undefined) patch.objective = objective
  const bindings = parseBindings(field(payload, 'bindings'))
  if (bindings !== undefined) patch.bindings = bindings
  return patch
}

export function applyHudPatch(patch: HudPatch): void {
  if (patch.vitals) Object.assign(game.vitals, patch.vitals)
  if (patch.credits !== undefined) game.credits = patch.credits
  if (patch.zone !== undefined) game.zone = patch.zone
  if (patch.wanted !== undefined) game.wanted = patch.wanted
  if (patch.objective) game.objective = patch.objective
  if (patch.bindings) Object.assign(game.bindings, patch.bindings)
}

/** `menu:open`: `{ screen = "inventory" | "phone" | "jobs" | "character" }`, inventory by default. */
export function parseMenuOpen(payload: unknown): MenuScreenId {
  const screen = isRecord(payload) ? field(payload, 'screen') : undefined
  return isScreenId(screen) && screen !== 'hud' ? screen : 'inventory'
}

/** `hud:toast`: `{ title, description?, intent?, durationMs? }`; invalid payloads are dropped. */
export function parseToast(payload: unknown): SbToastOptions | undefined {
  if (!isRecord(payload)) return undefined
  const title = text(field(payload, 'title'), 96)
  if (title === undefined) return undefined
  const options: SbToastOptions = { title }
  const description = text(field(payload, 'description'), 384)
  if (description !== undefined) options.description = description
  const intent = field(payload, 'intent')
  const knownIntent = toastIntents.find((candidate) => candidate === intent)
  if (knownIntent !== undefined) options.intent = knownIntent
  const duration = finite(field(payload, 'durationMs'))
  if (duration !== undefined)
    options.duration = duration === 0 ? 0 : Math.min(120_000, Math.max(750, duration))
  return options
}
