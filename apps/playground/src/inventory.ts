import { computed } from 'vue'
import { carryCapacityKg, items, type Item } from './data'
import { clampPercent, formatCredits, game, notify, vitalKeys } from './game'

export function quantityOf(item: Item): number {
  return game.quantities[item.id] ?? item.quantity
}

export const ownedItems = computed(() => items.filter((item) => quantityOf(item) > 0))

export const carryWeight = computed(() =>
  ownedItems.value.reduce((total, item) => total + item.weight * quantityOf(item), 0),
)

export const carryPercent = computed(() =>
  Math.min(100, (carryWeight.value / carryCapacityKg) * 100),
)

export function canUse(item: Item): boolean {
  return item.effect !== undefined && quantityOf(item) > 0
}

export function canSell(item: Item): boolean {
  return item.value > 0 && quantityOf(item) > 0
}

function setQuantity(item: Item, quantity: number): void {
  game.quantities[item.id] = Math.max(0, quantity)
}

export function useItem(item: Item): void {
  const effect = item.effect
  if (effect === undefined || quantityOf(item) === 0) return
  for (const key of vitalKeys) {
    const delta = effect[key]
    if (delta !== undefined) game.vitals[key] = clampPercent(game.vitals[key] + delta)
  }
  setQuantity(item, quantityOf(item) - 1)
  const summary = item.stats.map((stat) => `${stat.label} ${stat.value}`).join(', ')
  notify({ title: `Used ${item.name}`, description: summary, intent: 'success' })
}

export function dropItem(item: Item): void {
  const before = quantityOf(item)
  if (before === 0) return
  setQuantity(item, before - 1)
  notify({
    title: `Dropped ${item.name}`,
    description: before > 1 ? `${before - 1} left in the bag` : 'It is on the ground behind you',
    intent: 'neutral',
    action: { label: 'Undo', onClick: () => setQuantity(item, quantityOf(item) + 1) },
  })
}

export function sellItem(item: Item): void {
  if (!canSell(item)) return
  setQuantity(item, quantityOf(item) - 1)
  game.credits += item.value
  notify({
    title: `Sold ${item.name}`,
    description: `+${formatCredits(item.value)} credits`,
    intent: 'success',
  })
}
