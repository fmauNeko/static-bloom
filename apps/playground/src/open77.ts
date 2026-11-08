/**
 * `window.Open77` is the bridge OPEN//77 injects into WebUI pages. It exists only in the game, so
 * it is typed as optional and every call below is a no-op in a desktop browser: the same build
 * runs in both.
 */
interface Open77Bridge {
  on(event: string, handler: (payload: unknown) => void): void
  emit(event: string, payload?: unknown): void
  invoke(event: string, payload?: unknown): Promise<unknown>
  ready(): void
}

declare global {
  interface Window {
    Open77?: Open77Bridge
  }
}

/** Events `client.lua` sends with `page:send(event, payload)`. */
export type LuaEvent = 'hud:state' | 'hud:toast' | 'menu:open' | 'menu:close'

/** Events this page emits; `client.lua` receives them with `page:on(event, handler)`. */
export interface PageEvents {
  /** The player closed the menu: the client script hands keyboard and cursor back to the game. */
  'menu:close': Record<string, never>
  /** The player accepted a contract on the job board. */
  'job:accept': { readonly id: string }
  /** The player abandoned the active contract. */
  'job:abandon': { readonly id: string }
}

/** True inside the game, where the client script owns focus and sends the state. */
export function isInGame(): boolean {
  return window.Open77 !== undefined
}

export function onLua(event: LuaEvent, handler: (payload: unknown) => void): void {
  window.Open77?.on(event, handler)
}

export function emitToLua<Name extends keyof PageEvents>(
  event: Name,
  payload: PageEvents[Name],
): void {
  window.Open77?.emit(event, payload)
}

/** Fires the client script's `page:on("ui:ready")`. Anything Lua sent before this was dropped. */
export function ready(): void {
  window.Open77?.ready()
}
