import { expect, test, vi } from 'vitest'
import { userEvent } from 'vitest/browser'
import { SbColorSlider } from '../../src/components/color'
import { expectNoAxeViolations, renderWithProvider } from '../helpers'

test.each(['hue', 'saturation', 'lightness', 'alpha'] as const)(
  '%s slider changes from the keyboard',
  async (channel) => {
    const update = vi.fn()
    const screen = await renderWithProvider(SbColorSlider, {
      props: { channel, defaultValue: 'hsl(120, 50%, 50%)', 'onUpdate:modelValue': update },
    })
    const thumb = screen.getByRole('slider')
    await userEvent.tab()
    await userEvent.keyboard('{ArrowLeft}')
    await expect
      .element(thumb)
      .toHaveAttribute(
        'aria-valuenow',
        channel === 'hue' ? '119' : channel === 'alpha' ? '99' : '49',
      )
    expect(update).toHaveBeenCalled()
  },
)

test('vertical slider exposes its orientation and accessible channel name', async () => {
  const screen = await renderWithProvider(SbColorSlider, {
    props: { channel: 'hue', orientation: 'vertical' },
  })
  await expect
    .element(screen.getByRole('slider', { name: 'Hue' }))
    .toHaveAttribute('aria-orientation', 'vertical')
  await expectNoAxeViolations(screen.container)
})
