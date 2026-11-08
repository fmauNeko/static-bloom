import { expect } from 'vitest'
import type { AxeOptions } from '../helpers'

/**
 * Reka teleports tooltips, hover cards and menus to `<body>`, outside the page's landmarks, by design
 * (they are transient and tied to their trigger through aria-describedby / aria-controls). axe's
 * best-practice `region` rule audits the page's landmark structure, which the consuming app owns, so
 * it is disabled for audits of those open popups only. Every other rule still runs.
 */
export const portalledPopupAxe: AxeOptions = { disableRules: ['region'] }

/**
 * Resolves once every CSS animation in the document has finished. Enter animations use
 * `fill-mode: both`, so finished animations stay listed; they are settled once `finished`.
 */
export async function animationsSettled(): Promise<void> {
  await expect
    .poll(() => document.getAnimations().every((animation) => animation.playState === 'finished'))
    .toBe(true)
}

/** Rounded bounding box of an element, for geometry assertions that must not depend on subpixels. */
export function box(element: Element): {
  top: number
  right: number
  bottom: number
  left: number
  width: number
} {
  const rect = element.getBoundingClientRect()
  return {
    top: Math.round(rect.top),
    right: Math.round(rect.right),
    bottom: Math.round(rect.bottom),
    left: Math.round(rect.left),
    width: Math.round(rect.width),
  }
}
