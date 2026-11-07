import { expect, test, vi } from 'vitest'
import { userEvent } from 'vitest/browser'
import { SbColorField } from '../../src/components/color'
import { expectNoAxeViolations, renderWithProvider } from '../helpers'

test('field parses typed colors and commits v-model', async () => {
  const update = vi.fn()
  const screen = await renderWithProvider(SbColorField, {
    props: { defaultValue: '#ff0000', label: 'Paint hex', 'onUpdate:modelValue': update },
  })
  await userEvent.fill(screen.getByRole('textbox', { name: 'Paint hex' }), '#00ff00')
  await userEvent.keyboard('{Enter}')
  expect(update).toHaveBeenLastCalledWith('#00ff00')
  await expect.element(screen.getByRole('textbox')).toHaveValue('#00ff00')
})

test('field rejects invalid input without changing the color', async () => {
  const update = vi.fn()
  const screen = await renderWithProvider(SbColorField, {
    props: { defaultValue: '#ff0000', 'onUpdate:modelValue': update },
  })
  await userEvent.fill(screen.getByRole('textbox'), 'not-a-color')
  await userEvent.keyboard('{Enter}')
  await expect.element(screen.getByRole('textbox')).toHaveValue('#ff0000')
  expect(update).not.toHaveBeenCalled()
})

test('channel field clamps input and accepts external v-model updates', async () => {
  const screen = await renderWithProvider(SbColorField, {
    props: { modelValue: '#ff000080', channel: 'alpha', label: 'Opacity' },
  })
  await expect.element(screen.getByRole('textbox', { name: 'Opacity' })).toHaveValue('50')
  await screen.rerender({ modelValue: '#ff0000' })
  await expect.element(screen.getByRole('textbox')).toHaveValue('100')
  await expectNoAxeViolations(screen.container)
})
