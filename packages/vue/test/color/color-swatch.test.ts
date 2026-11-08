import { defineComponent, h, ref } from 'vue'
import type { AcceptableValue } from 'reka-ui'
import { expect, test } from 'vitest'
import { userEvent } from 'vitest/browser'
import {
  SbColorSwatch,
  SbColorSwatchPicker,
  SbColorSwatchPickerItem,
} from '../../src/components/color'
import { expectNoAxeViolations, renderWithProvider } from '../helpers'

test('swatch exposes a supplied accessible color name and alpha', async () => {
  const screen = await renderWithProvider(SbColorSwatch, {
    props: { color: '#ff000080', label: 'Translucent red', size: 'lg', shape: 'square' },
  })
  await expect.element(screen.getByRole('img', { name: 'Translucent red' })).toBeVisible()
  expect(screen.getByRole('img').element().getAttribute('style')).toContain(
    '--reka-color-swatch-alpha: 0.501',
  )
  await expectNoAxeViolations(screen.container)
})

test('swatch picker selects with arrow keys and updates the bound value', async () => {
  const Harness = defineComponent({
    setup() {
      const value = ref('#ff0000')
      return () =>
        h('div', [
          h(
            SbColorSwatchPicker,
            {
              modelValue: value.value,
              'onUpdate:modelValue': (next: AcceptableValue) => {
                if (typeof next === 'string') value.value = next
              },
              'aria-label': 'Neon presets',
            },
            () => [
              h(SbColorSwatchPickerItem, { value: '#ff0000', label: 'Red' }),
              h(SbColorSwatchPickerItem, { value: '#00ff00', label: 'Green' }),
            ],
          ),
          h('output', { 'aria-label': 'Selected paint' }, value.value),
        ])
    },
  })
  const screen = await renderWithProvider(Harness)
  await userEvent.tab()
  await userEvent.keyboard('{ArrowRight}{Enter}')
  await expect
    .element(screen.getByRole('option', { name: 'Green' }))
    .toHaveAttribute('aria-selected', 'true')
  await expect.element(screen.getByLabelText('Selected paint')).toHaveTextContent('#00ff00')
  await expectNoAxeViolations(screen.container)
})
