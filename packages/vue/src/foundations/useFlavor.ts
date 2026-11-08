import {
  type App,
  type ComputedRef,
  computed,
  effectScope,
  getCurrentInstance,
  onMounted,
  type Ref,
  readonly,
  ref,
  watch,
} from 'vue'
import type { DarkFlavorName, FlavorName, FlavorPreference, LightFlavorName } from '../types'
import {
  type FlavorMeta,
  flavors,
  isDarkFlavor,
  isFlavorName,
  isFlavorPreference,
  themeOf,
} from './flavors'

/** localStorage key shared with the Astro/Starlight runtime. */
export const FLAVOR_STORAGE_KEY = 'static-bloom:flavor'
/** Document event dispatched by the Astro/Starlight runtime (`window.staticBloom`). */
export const FLAVOR_CHANGE_EVENT = 'static-bloom:flavor-change'

export interface MediaQueryLike {
  readonly matches: boolean
  addEventListener(type: 'change', listener: (event: { matches: boolean }) => void): void
  removeEventListener(type: 'change', listener: (event: { matches: boolean }) => void): void
}

export interface FlavorStorageLike {
  getItem(key: string): string | null
  setItem(key: string, value: string): void
}

/**
 * Shape of `window.staticBloom`, the page-level flavor runtime installed by
 * `@static-bloom/astro` / `@static-bloom/starlight`. When present it owns `<html>`.
 */
export interface FlavorRuntimeLike {
  getFlavor(): string
  resolve(): string
  setFlavor(flavor: FlavorPreference): void
}

export interface UseFlavorOptions {
  /** Flavors used when the preference is `auto`. */
  defaults?: { dark?: DarkFlavorName; light?: LightFlavorName }
  /** Initial preference when nothing is persisted. @default 'auto' */
  defaultFlavor?: FlavorPreference
  /** @default 'static-bloom:flavor' */
  storageKey?: string
  /** Storage used for persistence; `null` disables it. @default window.localStorage */
  storage?: FlavorStorageLike | null
  /** Element receiving `data-flavor`/`data-theme`/`color-scheme`; `null` applies nothing. @default document.documentElement */
  target?: HTMLElement | (() => HTMLElement | null) | null
  /** Media-query factory, injectable for tests. @default window.matchMedia */
  matchMedia?: (query: string) => MediaQueryLike | null
  /**
   * Page-level runtime to delegate to; `null` forces standalone mode.
   * @default window.staticBloom when it exists
   */
  runtime?: FlavorRuntimeLike | null
}

export interface UseFlavorReturn {
  /** The user's preference, `auto` included. */
  readonly flavor: Readonly<Ref<FlavorPreference>>
  /** The concrete flavor currently applied. */
  readonly resolvedFlavor: ComputedRef<FlavorName>
  readonly isDark: ComputedRef<boolean>
  readonly flavors: readonly FlavorMeta[]
  setFlavor(preference: FlavorPreference): void
}

interface FlavorState extends UseFlavorReturn {
  start(): void
  stop(): void
}

const LIGHT_SCHEME_QUERY = '(prefers-color-scheme: light)'
const isClient = typeof window !== 'undefined' && typeof document !== 'undefined'

function readStorage(storage: FlavorStorageLike, key: string): string | null {
  try {
    return storage.getItem(key)
  } catch (error) {
    if (error instanceof DOMException) return null
    throw error
  }
}

function writeStorage(storage: FlavorStorageLike, key: string, value: string): void {
  try {
    storage.setItem(key, value)
  } catch (error) {
    // Blocked or full storage must not break flavor switching for the current page.
    if (error instanceof DOMException) return
    throw error
  }
}

function resolveTarget(target: UseFlavorOptions['target']): HTMLElement | null {
  if (target === null) return null
  if (target === undefined) return document.documentElement
  return typeof target === 'function' ? target() : target
}

/** Boundary parse of the untyped `window.staticBloom` global. */
function readWindowRuntime(): FlavorRuntimeLike | null {
  const candidate: unknown = Reflect.get(window, 'staticBloom')
  if (typeof candidate !== 'object' || candidate === null) return null
  const getFlavor: unknown = Reflect.get(candidate, 'getFlavor')
  const resolve: unknown = Reflect.get(candidate, 'resolve')
  const setFlavor: unknown = Reflect.get(candidate, 'setFlavor')
  if (
    typeof getFlavor !== 'function' ||
    typeof resolve !== 'function' ||
    typeof setFlavor !== 'function'
  ) {
    return null
  }
  return {
    getFlavor: () => String(getFlavor.call(candidate)),
    resolve: () => String(resolve.call(candidate)),
    setFlavor: (flavor) => {
      setFlavor.call(candidate, flavor)
    },
  }
}

interface FlavorChangeDetail {
  flavor: FlavorPreference
  resolved: FlavorName | undefined
}

/** Boundary parse of the `static-bloom:flavor-change` CustomEvent detail. */
function readChangeDetail(event: Event): FlavorChangeDetail | null {
  if (!(event instanceof CustomEvent)) return null
  const detail: unknown = event.detail
  if (typeof detail !== 'object' || detail === null) return null
  const flavor: unknown = Reflect.get(detail, 'flavor')
  if (!isFlavorPreference(flavor)) return null
  const resolved: unknown = Reflect.get(detail, 'resolved')
  return { flavor, resolved: isFlavorName(resolved) ? resolved : undefined }
}

function createFlavorState(options: UseFlavorOptions): FlavorState {
  const scope = effectScope(true)
  const state = scope.run((): FlavorState => {
    const darkDefault: DarkFlavorName = options.defaults?.dark ?? 'midnight'
    const lightDefault: LightFlavorName = options.defaults?.light ?? 'daybreak'
    const storageKey = options.storageKey ?? FLAVOR_STORAGE_KEY

    const flavor = ref<FlavorPreference>(options.defaultFlavor ?? 'auto')
    const systemLight = ref(false)
    const runtimeResolved = ref<FlavorName>()
    const resolvedFlavor = computed<FlavorName>(
      () =>
        runtimeResolved.value ??
        (flavor.value === 'auto' ? (systemLight.value ? lightDefault : darkDefault) : flavor.value),
    )
    const isDark = computed(() => isDarkFlavor(resolvedFlavor.value))

    let explicitlySet = false
    let started = false
    let runtime: FlavorRuntimeLike | null = null
    let media: MediaQueryLike | null = null
    const onMediaChange = (event: { matches: boolean }): void => {
      systemLight.value = event.matches
      runtimeResolved.value = undefined
    }

    /** Mirror a page-level change (Astro runtime, another island) into this state. */
    function syncFrom(preference: FlavorPreference, resolved: FlavorName | undefined): void {
      flavor.value = preference
      runtimeResolved.value = resolved
      if (preference === 'auto' && resolved !== undefined)
        systemLight.value = !isDarkFlavor(resolved)
    }

    const onDocumentChange = (event: Event): void => {
      const detail = readChangeDetail(event)
      if (detail) syncFrom(detail.flavor, detail.resolved)
    }

    function setFlavor(preference: FlavorPreference): void {
      explicitlySet = true
      if (runtime) {
        // Single source of truth on websites: the runtime persists, applies and
        // dispatches the change event, which flows back through `onDocumentChange`.
        runtime.setFlavor(preference)
        return
      }
      flavor.value = preference
      runtimeResolved.value = undefined
    }

    function apply(): void {
      const element = resolveTarget(options.target)
      if (!element) return
      const theme = themeOf(resolvedFlavor.value)
      element.dataset['flavor'] = resolvedFlavor.value
      element.dataset['theme'] = theme
      element.style.colorScheme = theme
    }

    function start(): void {
      if (started || !isClient) return
      started = true
      document.addEventListener(FLAVOR_CHANGE_EVENT, onDocumentChange)
      runtime = options.runtime === undefined ? readWindowRuntime() : options.runtime
      if (runtime) {
        // The runtime already owns <html>, storage and the media query.
        const current = runtime.getFlavor()
        const resolved = runtime.resolve()
        syncFrom(
          isFlavorPreference(current) ? current : 'auto',
          isFlavorName(resolved) ? resolved : undefined,
        )
        return
      }
      const storage = options.storage === undefined ? window.localStorage : options.storage
      if (storage && !explicitlySet) {
        const stored = readStorage(storage, storageKey)
        if (isFlavorPreference(stored)) flavor.value = stored
      }
      const matchMedia = options.matchMedia ?? ((query: string) => window.matchMedia(query))
      media = matchMedia(LIGHT_SCHEME_QUERY)
      if (media) {
        systemLight.value = media.matches
        media.addEventListener('change', onMediaChange)
      }
      scope.run(() => {
        watch([resolvedFlavor, isDark], apply, { immediate: true, flush: 'sync' })
        if (storage) {
          watch(flavor, (preference) => writeStorage(storage, storageKey, preference), {
            flush: 'sync',
          })
        }
      })
    }

    function stop(): void {
      if (isClient) document.removeEventListener(FLAVOR_CHANGE_EVENT, onDocumentChange)
      media?.removeEventListener('change', onMediaChange)
      media = null
      scope.stop()
    }

    return { flavor: readonly(flavor), resolvedFlavor, isDark, flavors, setFlavor, start, stop }
  })
  if (!state) throw new Error('useFlavor: effect scope was already stopped')
  return state
}

const statesByApp = new WeakMap<App, FlavorState>()
let detachedState: FlavorState | undefined

/**
 * Reactive flavor (theme) controller shared by every call inside one Vue app.
 *
 * - SSR-safe: nothing touches `window`/`document` until the first component mounts.
 * - Standalone (in-game, no page runtime): persists under `static-bloom:flavor`, follows
 *   `prefers-color-scheme` while `auto`, and sets `data-flavor` + `data-theme` +
 *   `color-scheme` on the target element (default `<html>`).
 * - On websites with the Astro/Starlight runtime (`window.staticBloom`): delegates
 *   `setFlavor` to it and mirrors its `static-bloom:flavor-change` events, so Vue islands
 *   and the page-level selector never disagree.
 *
 * `options` are honoured by the first call that creates the state for an app.
 */
export function useFlavor(options: UseFlavorOptions = {}): UseFlavorReturn {
  const instance = getCurrentInstance()
  if (!instance) {
    detachedState ??= createFlavorState(options)
    detachedState.start()
    return detachedState
  }
  const app = instance.appContext.app
  let state = statesByApp.get(app)
  if (!state) {
    state = createFlavorState(options)
    statesByApp.set(app, state)
    const created = state
    app.onUnmount(() => {
      created.stop()
      statesByApp.delete(app)
    })
  }
  onMounted(state.start)
  return state
}
