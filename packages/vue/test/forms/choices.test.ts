import { defineComponent, h, ref } from 'vue'
import type { AcceptableValue } from 'reka-ui'
import { expect, test } from 'vitest'
import { userEvent } from 'vitest/browser'
import {
  SbCheckbox,
  SbCheckboxGroup,
  SbRadioGroup,
  SbRadioGroupItem,
  SbSwitch,
} from '../../src/components/forms'
import { expectNoAxeViolations, renderWithProvider } from '../helpers'

test('Space toggles a checkbox and updates v-model', async () => {
  const value = ref<boolean | 'indeterminate'>(false)
  const screen = await renderWithProvider(
    defineComponent(
      () => () =>
        h(SbCheckbox, {
          modelValue: value.value,
          'onUpdate:modelValue': (v: boolean | 'indeterminate') => {
            value.value = v
          },
          'aria-label': 'Accept',
        }),
    ),
  )
  await userEvent.tab()
  await userEvent.keyboard(' ')
  expect(value.value).toBe(true)
  await expect.element(screen.getByRole('checkbox')).toBeChecked()
  value.value = false
  await expect.element(screen.getByRole('checkbox')).not.toBeChecked()
  await expectNoAxeViolations(screen.container)
})

test('checkbox exposes indeterminate as mixed', async () => {
  const screen = await renderWithProvider(SbCheckbox, {
    props: { defaultValue: 'indeterminate' },
    attrs: { 'aria-label': 'All' },
  })
  await expect.element(screen.getByRole('checkbox')).toHaveAttribute('aria-checked', 'mixed')
  await userEvent.click(screen.getByRole('checkbox'))
  await expect.element(screen.getByRole('checkbox')).toBeChecked()
})

test('disabled checkbox cannot toggle', async () => {
  const screen = await renderWithProvider(SbCheckbox, {
    props: { disabled: true, invalid: true },
    attrs: { 'aria-label': 'Locked' },
  })
  await expect.element(screen.getByRole('checkbox')).toBeDisabled()
  await expect.element(screen.getByRole('checkbox')).toHaveAttribute('aria-invalid', 'true')
})

test('checkbox group round trips selected values', async () => {
  const value = ref<AcceptableValue[]>([])
  const screen = await renderWithProvider(
    defineComponent(
      () => () =>
        h(
          SbCheckboxGroup,
          {
            modelValue: value.value,
            'onUpdate:modelValue': (v: AcceptableValue[]) => {
              value.value = v
            },
          },
          () => h(SbCheckbox, { value: 'tech', 'aria-label': 'Tech' }),
        ),
    ),
  )
  await userEvent.click(screen.getByRole('checkbox'))
  expect(value.value).toEqual(['tech'])
})

test('Space toggles a switch and updates v-model', async () => {
  const value = ref(false)
  const screen = await renderWithProvider(
    defineComponent(
      () => () =>
        h(SbSwitch, {
          modelValue: value.value,
          'onUpdate:modelValue': (v: boolean) => {
            value.value = v
          },
          'aria-label': 'Voice',
        }),
    ),
  )
  await userEvent.tab()
  await userEvent.keyboard(' ')
  expect(value.value).toBe(true)
  value.value = false
  await expect.element(screen.getByRole('switch')).not.toBeChecked()
  await expectNoAxeViolations(screen.container)
})

test('disabled switch exposes its disabled state', async () => {
  const screen = await renderWithProvider(SbSwitch, {
    props: { disabled: true },
    attrs: { 'aria-label': 'Voice' },
  })
  await expect.element(screen.getByRole('switch')).toBeDisabled()
})

test('radio arrows select the next item and round trip the model', async () => {
  const value = ref<AcceptableValue>('nomad')
  const screen = await renderWithProvider(
    defineComponent(
      () => () =>
        h(
          SbRadioGroup,
          {
            modelValue: value.value,
            'onUpdate:modelValue': (v: AcceptableValue) => {
              value.value = v
            },
            orientation: 'horizontal',
            'aria-label': 'Origin',
          },
          () => [
            h(SbRadioGroupItem, { value: 'nomad' }, () => 'Nomad'),
            h(SbRadioGroupItem, { value: 'street' }, () => 'Streetkid'),
          ],
        ),
    ),
  )
  await userEvent.tab()
  await userEvent.keyboard('{ArrowRight}')
  await expect.element(screen.getByRole('radio', { name: 'Streetkid' })).toBeChecked()
  expect(value.value).toBe('street')
  value.value = 'nomad'
  await expect.element(screen.getByRole('radio', { name: 'Nomad' })).toBeChecked()
  await expectNoAxeViolations(screen.container)
})
