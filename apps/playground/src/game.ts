import { reactive } from 'vue'
import { useToast, type AccentName, type SbToastOptions } from '@static-bloom/vue'
import { emitToLua } from './open77'

export const screenIds = ['hud', 'inventory', 'phone', 'jobs', 'character'] as const
export type ScreenId = (typeof screenIds)[number]
export type MenuScreenId = Exclude<ScreenId, 'hud'>

export function isScreenId(value: unknown): value is ScreenId {
  return typeof value === 'string' && screenIds.some((id) => id === value)
}

export type ToastPosition =
  'top-right' | 'top-left' | 'top-center' | 'bottom-right' | 'bottom-left' | 'bottom-center'
export type Units = 'metric' | 'imperial'

export interface Vitals {
  health: number
  stamina: number
  armor: number
  heat: number
}

export const vitalKeys = [
  'health',
  'stamina',
  'armor',
  'heat',
] as const satisfies readonly (keyof Vitals)[]

export interface Objective {
  title: string
  detail: string
  distanceKm: number
}

export interface Settings {
  volume: number
  hudScale: number
  showMinimap: boolean
  showKeyHints: boolean
  doNotDisturb: boolean
  toastPosition: ToastPosition
  minimapZoom: number
  units: Units
  accent: AccentName
  confirmAbandon: boolean
}

/** Everything the HUD shows; `client.lua` patches it with `hud:state`. */
export interface GameState {
  screen: ScreenId
  vitals: Vitals
  credits: number
  zone: string
  wanted: number
  objective: Objective
  /** Keys shown in the hints; Lua sends the player's real bindings. */
  bindings: Record<ScreenId, string>
  /** Item id -> quantity; 0 means the item left the inventory. */
  quantities: Record<string, number>
  activeJobId: string | null
  phoneUnlocked: boolean
  settings: Settings
}

export const idleObjective: Objective = {
  title: 'Check the job board',
  detail: 'Contracts open in Harbor Ward',
  distanceKm: 0.4,
}

export const game = reactive<GameState>({
  screen: 'hud',
  vitals: { health: 72, stamina: 58, armor: 40, heat: 64 },
  credits: 12_480,
  zone: 'Harbor Ward',
  wanted: 2,
  objective: { ...idleObjective },
  bindings: { hud: 'F1', inventory: 'F2', phone: 'F3', jobs: 'F4', character: 'F5' },
  quantities: {},
  activeJobId: null,
  phoneUnlocked: false,
  settings: {
    volume: 70,
    hudScale: 100,
    showMinimap: true,
    showKeyHints: true,
    doNotDisturb: false,
    toastPosition: 'bottom-right',
    minimapZoom: 2,
    units: 'metric',
    accent: 'plasma',
    confirmAbandon: true,
  },
})

/** The player closed the menu: back to the HUD, and the client script releases focus. */
export function closeMenu(): void {
  if (game.screen === 'hud') return
  game.screen = 'hud'
  emitToLua('menu:close', {})
}

/** Dock and tab clicks: picking the HUD closes the menu. */
export function selectScreen(id: ScreenId): void {
  if (id === 'hud') closeMenu()
  else game.screen = id
}

/** Shortcut keys: the key of the open screen closes it again. */
export function toggleScreen(id: ScreenId): void {
  if (id === 'hud' || id === game.screen) closeMenu()
  else game.screen = id
}

const { toast } = useToast()

/** Queues a toast unless Do not disturb holds it; danger toasts always show. */
export function notify(options: SbToastOptions): void {
  if (game.settings.doNotDisturb && options.intent !== 'danger') return
  toast(options)
}

export function setAccent(accent: AccentName): void {
  game.settings.accent = accent
  document.documentElement.dataset['accent'] = accent
}

export function formatCredits(value: number): string {
  return value.toLocaleString('en-US')
}

export function formatDistance(km: number): string {
  return game.settings.units === 'metric'
    ? `${km.toFixed(1)} km`
    : `${(km * 0.621_371).toFixed(1)} mi`
}

export function clampPercent(value: number): number {
  return Math.min(100, Math.max(0, Math.round(value)))
}
