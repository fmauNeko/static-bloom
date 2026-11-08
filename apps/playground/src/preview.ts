/**
 * Browser preview only: the procedural backdrop that stands in for the game, and simulated game
 * events for the HUD. Inside the game `window.Open77` exists, none of this renders, and the client
 * script drives the HUD with `hud:state` and `hud:toast` instead.
 */
import { reactive } from 'vue'
import { items } from './data'
import { clampPercent, formatCredits, game, notify, selectScreen } from './game'
import { useItem } from './inventory'
import { isInGame } from './open77'

export const preview = reactive({
  enabled: !isInGame(),
  backdrop: !isInGame(),
})

export function toggleBackdrop(): void {
  preview.backdrop = !preview.backdrop
}

export const simulatedEvents = [
  { id: 'hit', label: 'Take a hit' },
  { id: 'stim', label: 'Use a stim pack' },
  { id: 'sprint', label: 'Sprint' },
  { id: 'overclock', label: 'Overclock cyberware' },
  { id: 'payday', label: 'Get paid' },
  { id: 'wanted', label: 'Raise wanted level' },
  { id: 'lie-low', label: 'Lie low' },
  { id: 'message', label: 'Receive a message' },
] as const

export type SimulatedEvent = (typeof simulatedEvents)[number]['id']

function assertNever(value: never): never {
  throw new TypeError(`Unhandled simulated event: ${String(value)}`)
}

export function simulate(event: SimulatedEvent): void {
  const vitals = game.vitals
  switch (event) {
    case 'hit':
      vitals.armor = clampPercent(vitals.armor - 12)
      vitals.health = clampPercent(vitals.health - 18)
      notify({
        title: 'Taking fire',
        description: `Health ${vitals.health}. Get to cover.`,
        intent: 'danger',
      })
      return
    case 'stim': {
      const stim = items.find((item) => item.id === 'stim-pack')
      if (stim) useItem(stim)
      return
    }
    case 'sprint':
      vitals.stamina = clampPercent(vitals.stamina - 30)
      return
    case 'overclock':
      vitals.heat = clampPercent(vitals.heat + 18)
      if (vitals.heat >= 85) {
        notify({
          title: 'Cyberware overheating',
          description: 'Implants throttle at 100 heat.',
          intent: 'warning',
        })
      }
      return
    case 'payday':
      game.credits += 1250
      notify({
        title: 'Payment received',
        description: `+${formatCredits(1250)} credits from Ines Kade`,
        intent: 'success',
      })
      return
    case 'wanted':
      game.wanted = Math.min(5, game.wanted + 1)
      notify({
        title: `Wanted level ${game.wanted}`,
        description: 'Harbor Watch is searching the area.',
        intent: 'danger',
      })
      return
    case 'lie-low':
      game.wanted = 0
      vitals.heat = clampPercent(vitals.heat - 30)
      notify({
        title: 'Search called off',
        description: 'Nobody is looking for you.',
        intent: 'info',
      })
      return
    case 'message':
      notify({
        title: 'Message from Ash Calder',
        description: 'Relay node 4 is dirty. Do not jack in without a filter.',
        intent: 'secondary',
        action: { label: 'Open phone', onClick: () => selectScreen('phone') },
      })
      return
    default:
      assertNever(event)
  }
}
