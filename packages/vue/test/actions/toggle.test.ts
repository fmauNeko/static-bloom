import { expect, test, vi } from 'vitest'
import { userEvent } from 'vitest/browser'
import { defineComponent, h, ref } from 'vue'
import { SbToggle, SbToggleGroup, SbToggleGroupItem } from '../../src/components/actions'
import { expectNoAxeViolations, renderWithProvider } from '../helpers'

test('SbToggle toggles aria-pressed and data-state and emits update:modelValue', async () => {
  const onUpdate = vi.fn()
  const screen = await renderWithProvider(SbToggle, {
    props: { 'onUpdate:modelValue': onUpdate, 'aria-label': 'Bold' },
    slots: { default: 'B' },
  })
  const toggle = screen.getByRole('button', { name: 'Bold' })
  expect(toggle.element().getAttribute('aria-pressed')).toBe('false')
  await userEvent.click(toggle)
  expect(onUpdate).toHaveBeenCalledWith(true)
  expect(toggle.element().getAttribute('data-state')).toBe('on')
  await userEvent.keyboard(' ')
  expect(toggle.element().getAttribute('aria-pressed')).toBe('false')
  await expectNoAxeViolations(screen.container)
})

test('SbToggle supports v-model round trips', async () => {
  const model = ref(false)
  const Harness = defineComponent({
    setup: () => () =>
      h(
        SbToggle,
        {
          modelValue: model.value,
          'onUpdate:modelValue': (v: boolean) => (model.value = v),
          'aria-label': 'Mute',
        },
        () => 'M',
      ),
  })
  const screen = await renderWithProvider(Harness)
  await userEvent.click(screen.getByRole('button', { name: 'Mute' }))
  expect(model.value).toBe(true)
  await expect
    .element(screen.getByRole('button', { name: 'Mute' }))
    .toHaveAttribute('data-state', 'on')
})

test('SbToggle disabled blocks interaction', async () => {
  const screen = await renderWithProvider(SbToggle, {
    props: { disabled: true, 'aria-label': 'Off' },
    slots: { default: 'X' },
  })
  await expect.element(screen.getByRole('button', { name: 'Off' })).toBeDisabled()
})

test('SbToggleGroup single selection uses roving focus with arrow keys', async () => {
  const model = ref<string | undefined>('left')
  const Harness = defineComponent({
    setup: () => () =>
      h(
        SbToggleGroup,
        {
          type: 'single',
          variant: 'outline',
          modelValue: model.value,
          'onUpdate:modelValue': (v: unknown) =>
            (model.value = typeof v === 'string' ? v : undefined),
          'aria-label': 'Alignment',
        },
        () =>
          ['left', 'center', 'right'].map((value) =>
            h(SbToggleGroupItem, { value, 'aria-label': value }, () => value[0]),
          ),
      ),
  })
  const screen = await renderWithProvider(Harness)
  await expect.element(screen.getByRole('group', { name: 'Alignment' })).toBeVisible()
  await userEvent.click(screen.getByRole('button', { name: 'center' }))
  expect(model.value).toBe('center')
  await userEvent.keyboard('{ArrowRight}')
  await expect.element(screen.getByRole('button', { name: 'right' })).toHaveFocus()
  await expectNoAxeViolations(screen.container)
})

test('SbToggleGroup multiple selection keeps several items pressed', async () => {
  const model = ref<string[]>([])
  const Harness = defineComponent({
    setup: () => () =>
      h(
        SbToggleGroup,
        {
          type: 'multiple',
          modelValue: model.value,
          'onUpdate:modelValue': (v: unknown) =>
            (model.value = Array.isArray(v)
              ? v.filter((item): item is string => typeof item === 'string')
              : []),
          'aria-label': 'Format',
        },
        () =>
          ['bold', 'italic'].map((value) =>
            h(SbToggleGroupItem, { value, size: 'sm' }, () => value),
          ),
      ),
  })
  const screen = await renderWithProvider(Harness)
  await userEvent.click(screen.getByRole('button', { name: 'bold' }))
  await userEvent.click(screen.getByRole('button', { name: 'italic' }))
  expect(model.value).toEqual(['bold', 'italic'])
})
