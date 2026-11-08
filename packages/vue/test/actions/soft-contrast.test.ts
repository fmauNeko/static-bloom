import { expect, test } from 'vitest'
import { defineComponent, h } from 'vue'
import { SbBadge, SbButton } from '../../src/components/actions'
import { renderWithProvider } from '../helpers'

const FLAVORS = ['dusk', 'midnight', 'blackout', 'daybreak'] as const
const SURFACES = ['canvas', 'canvas-subtle', 'panel', 'canvas-sunken'] as const
const INTENTS = ['primary', 'secondary', 'info', 'success', 'warning', 'danger'] as const
const ACCENTS = [
  'plasma',
  'laser',
  'ember',
  'sodium',
  'halogen',
  'acid',
  'coolant',
  'frost',
  'ion',
  'ultraviolet',
  'orchid',
  'chrome',
] as const

type Rgb = readonly [number, number, number]

const canvas = Object.assign(document.createElement('canvas'), { width: 1, height: 1 })
const context = canvas.getContext('2d', { willReadFrequently: true })

/** Paints a computed CSS color over an opaque color, the way the page composites it. */
function paint(color: string, under: string): Rgb {
  if (!context) throw new Error('2d canvas context unavailable')
  context.clearRect(0, 0, 1, 1)
  context.fillStyle = under
  context.fillRect(0, 0, 1, 1)
  context.fillStyle = color
  context.fillRect(0, 0, 1, 1)
  const [r = 0, g = 0, b = 0] = context.getImageData(0, 0, 1, 1).data
  return [r, g, b]
}

const css = ([r, g, b]: Rgb) => `rgb(${r} ${g} ${b})`
const channel = (value: number) => {
  const c = value / 255
  return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
}
const luminance = ([r, g, b]: Rgb) =>
  0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b)
const contrast = (a: Rgb, b: Rgb) => {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return ((light ?? 0) + 0.05) / ((dark ?? 0) + 0.05)
}

test.each(FLAVORS)(
  'soft badges and soft buttons keep 4.5:1 text on every surface in %s',
  async (flavor) => {
    const Harness = defineComponent({
      setup: () => () =>
        h(
          'div',
          { 'data-flavor': flavor },
          SURFACES.map((surface) =>
            h(
              'div',
              { 'data-surface': surface, style: { backgroundColor: `var(--sb-${surface})` } },
              [
                ...INTENTS.map((intent) =>
                  h(SbBadge, { intent, 'data-case': `badge ${intent}` }, () => 'Badge'),
                ),
                ...ACCENTS.map((accent) =>
                  h(SbBadge, { accent, 'data-case': `badge ${accent}` }, () => 'Badge'),
                ),
                ...INTENTS.map((intent) =>
                  h(
                    SbButton,
                    { variant: 'soft', intent, 'data-case': `button ${intent}` },
                    () => 'Button',
                  ),
                ),
              ],
            ),
          ),
        ),
    })
    const screen = await renderWithProvider(Harness)
    const cases = [...screen.container.querySelectorAll<HTMLElement>('[data-case]')]
    expect(cases).toHaveLength(SURFACES.length * (INTENTS.length * 2 + ACCENTS.length))
    const failures: string[] = []
    for (const element of cases) {
      const surface = element.closest<HTMLElement>('[data-surface]')
      if (!surface) throw new Error(`${element.dataset['case']} is outside a surface`)
      const ground = paint(getComputedStyle(surface).backgroundColor, 'white')
      const fill = paint(getComputedStyle(element).backgroundColor, css(ground))
      const ink = paint(getComputedStyle(element).color, css(fill))
      const ratio = contrast(ink, fill)
      if (ratio < 4.5)
        failures.push(
          `${surface.dataset['surface']}: ${element.dataset['case']} ${ratio.toFixed(2)}:1`,
        )
    }
    expect(failures).toEqual([])
  },
)
