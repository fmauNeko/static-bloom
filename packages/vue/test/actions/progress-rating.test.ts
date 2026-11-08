import { expect, test, vi } from 'vitest'
import { userEvent } from 'vitest/browser'
import { defineComponent, h, ref } from 'vue'
import { SbProgress, SbRating } from '../../src/components/actions'
import { expectNoAxeViolations, renderWithProvider } from '../helpers'

test('SbProgress exposes progressbar values and an indeterminate state', async () => {
  const Harness = defineComponent({
    setup: () => () =>
      h('div', [
        h(SbProgress, { modelValue: 40, label: 'Upload', glow: true, intent: 'success' }),
        h(SbProgress, { modelValue: null, label: 'Syncing', size: 'lg' }),
      ]),
  })
  const screen = await renderWithProvider(Harness)
  const determinate = screen.getByRole('progressbar', { name: 'Upload' }).element()
  expect(determinate.getAttribute('aria-valuenow')).toBe('40')
  expect(determinate.getAttribute('aria-valuemax')).toBe('100')
  const indeterminate = screen.getByRole('progressbar', { name: 'Syncing' }).element()
  expect(indeterminate.getAttribute('data-state')).toBe('indeterminate')
  expect(indeterminate.hasAttribute('aria-valuenow')).toBe(false)
  await expectNoAxeViolations(screen.container)
})

test('SbRating selects with the pointer and the keyboard and emits the value', async () => {
  const model = ref(2)
  const Harness = defineComponent({
    setup: () => () =>
      h(SbRating, {
        modelValue: model.value,
        'onUpdate:modelValue': (v: number) => (model.value = v),
        label: 'Quality',
      }),
  })
  const screen = await renderWithProvider(Harness)
  await expect.element(screen.getByRole('radiogroup', { name: 'Quality' })).toBeVisible()
  await userEvent.click(screen.getByRole('radio', { name: '4 stars' }))
  expect(model.value).toBe(4)
  await userEvent.keyboard('{ArrowRight}')
  await expect.element(screen.getByRole('radio', { name: '5 stars' })).toHaveFocus()
  await userEvent.keyboard(' ')
  await expect.poll(() => model.value).toBe(5)
  await expectNoAxeViolations(screen.container)
})

test('SbRating respects disabled and readonly display mode', async () => {
  const onUpdate = vi.fn()
  const disabled = await renderWithProvider(SbRating, {
    props: { modelValue: 1, disabled: true, 'onUpdate:modelValue': onUpdate },
  })
  await expect.element(disabled.getByRole('radio', { name: '3 stars' })).toBeDisabled()
  disabled.unmount()
  const readonly = await renderWithProvider(SbRating, {
    props: { modelValue: 3.5, readonly: true, label: 'Score', size: 'sm' },
  })
  await expect
    .element(readonly.getByRole('img', { name: 'Score: 3.5 out of 5 stars' }))
    .toBeVisible()
  expect(readonly.container.querySelectorAll('button')).toHaveLength(0)
  await expectNoAxeViolations(readonly.container)
})
