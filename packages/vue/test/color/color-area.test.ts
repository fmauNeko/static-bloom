import { expect, test, vi } from 'vitest'
import { userEvent } from 'vitest/browser'
import { SbColorArea } from '../../src/components/color'
import { expectNoAxeViolations, renderWithProvider } from '../helpers'

test.each([
  ['ArrowRight', 'Hue 121, Saturation 50'],
  ['ArrowLeft', 'Hue 119, Saturation 50'],
  ['ArrowUp', 'Hue 120, Saturation 51'],
  ['ArrowDown', 'Hue 120, Saturation 49'],
  ['PageUp', 'Hue 120, Saturation 60'],
  ['PageDown', 'Hue 120, Saturation 40'],
])('area responds to %s', async (key, valueText) => {
  const update = vi.fn()
  const screen = await renderWithProvider(SbColorArea, {
    props: { defaultValue: 'hsl(120, 50%, 50%)', 'onUpdate:modelValue': update },
  })
  const thumb = screen.getByRole('slider')
  await userEvent.tab()
  await userEvent.keyboard(`{${key}}`)
  await expect.element(thumb).toHaveAttribute('aria-valuetext', valueText)
  expect(update).toHaveBeenCalled()
})

test('disabled area cannot change and is accessible', async () => {
  const screen = await renderWithProvider(SbColorArea, { props: { disabled: true } })
  await expect.element(screen.getByRole('group')).toHaveAttribute('data-disabled')
  await expect.element(screen.getByRole('slider')).not.toHaveAttribute('tabindex')
  await expectNoAxeViolations(screen.container)
})
