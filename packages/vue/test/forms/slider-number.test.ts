import { defineComponent, h, ref } from 'vue'
import { expect, test } from 'vitest'
import { userEvent } from 'vitest/browser'
import { SbSlider, SbNumberField } from '../../src/components/forms'
import { expectNoAxeViolations, renderWithProvider } from '../helpers'

test.each([
  { key: '{ArrowRight}', value: 41 },
  { key: '{Home}', value: 0 },
  { key: '{End}', value: 100 },
])('slider handles $key and updates the model', async ({ key, value }) => {
  const model = ref<number[] | undefined>([40])
  const screen = await renderWithProvider(
    defineComponent(
      () => () =>
        h(SbSlider, {
          modelValue: model.value,
          'onUpdate:modelValue': (v: number[] | undefined) => {
            model.value = v
          },
          thumbLabels: ['Volume'],
        }),
    ),
  )
  await userEvent.tab()
  await userEvent.keyboard(key)
  expect(model.value).toEqual([value])
  await expect
    .element(screen.getByRole('slider', { name: 'Volume' }))
    .toHaveAttribute('aria-valuenow', String(value))
})

test('range slider has named thumbs and preserves parent values', async () => {
  const screen = await renderWithProvider(SbSlider, {
    props: { modelValue: [20, 80], thumbLabels: ['Minimum', 'Maximum'] },
  })
  await expect
    .element(screen.getByRole('slider', { name: 'Minimum' }))
    .toHaveAttribute('aria-valuenow', '20')
  await expect
    .element(screen.getByRole('slider', { name: 'Maximum' }))
    .toHaveAttribute('aria-valuenow', '80')
  await expectNoAxeViolations(screen.container)
})

test('disabled vertical slider removes thumbs from tab order', async () => {
  const screen = await renderWithProvider(SbSlider, {
    props: { disabled: true, orientation: 'vertical', defaultValue: [30] },
  })
  await expect.element(screen.getByRole('slider')).toHaveAttribute('aria-orientation', 'vertical')
  expect(screen.container.querySelector('[role="slider"]')?.getAttribute('tabindex')).not.toBe('0')
})

test('number field compact default increments and round trips values', async () => {
  const value = ref<number | undefined>(3)
  const screen = await renderWithProvider(
    defineComponent(
      () => () =>
        h(SbNumberField, {
          modelValue: value.value,
          'onUpdate:modelValue': (v: number | undefined) => {
            value.value = v
          },
          label: 'Body',
          min: 1,
          max: 10,
        }),
    ),
  )
  await userEvent.click(screen.getByRole('button', { name: 'Increase' }))
  expect(value.value).toBe(4)
  value.value = 8
  await expect.element(screen.getByRole('spinbutton', { name: 'Body' })).toHaveValue('8')
  await expectNoAxeViolations(screen.container)
})

test.each([
  { key: '{Home}', expected: '1' },
  { key: '{End}', expected: '10' },
  { key: '{ArrowUp}', expected: '4' },
])('number field supports $key', async ({ key, expected }) => {
  const screen = await renderWithProvider(SbNumberField, {
    props: { defaultValue: 3, min: 1, max: 10, label: 'Body' },
  })
  await userEvent.click(screen.getByRole('spinbutton'))
  await userEvent.keyboard(key)
  await expect.element(screen.getByRole('spinbutton')).toHaveValue(expected)
})
