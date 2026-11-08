import { expect, test } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import { expectNoAxeViolations, renderWithProvider } from '../helpers'
import TooltipFixture from './fixtures/TooltipFixture.vue'
import { animationsSettled, portalledPopupAxe } from './utils'

const trigger = () => page.getByRole('button', { name: 'Scan' })

test('keyboard focus opens the tooltip and the tooltip describes its trigger', async () => {
  await renderWithProvider(TooltipFixture)
  await userEvent.tab()
  await expect.element(page.getByRole('tooltip')).toHaveTextContent('Scan target (Q)')
  await expect.element(trigger()).toHaveAccessibleDescription('Scan target (Q)')
})

test('Escape dismisses the tooltip while the trigger keeps focus', async () => {
  await renderWithProvider(TooltipFixture)
  await userEvent.tab()
  await expect.element(page.getByRole('tooltip')).toBeInTheDocument()
  await userEvent.keyboard('{Escape}')
  await expect.element(page.getByRole('tooltip')).not.toBeInTheDocument()
  await expect.element(trigger()).toHaveFocus()
})

test('hovering the trigger opens the tooltip and leaving it closes the tooltip', async () => {
  await renderWithProvider(TooltipFixture, { provider: { tooltipDelay: 0 } })
  await userEvent.hover(trigger())
  await expect.element(page.getByRole('tooltip')).toHaveTextContent('Scan target (Q)')
  await userEvent.unhover(trigger())
  await expect.element(page.getByRole('tooltip')).not.toBeInTheDocument()
})

test('open tooltip has no axe violations', async () => {
  await renderWithProvider(TooltipFixture)
  await userEvent.tab()
  await expect.element(page.getByRole('tooltip')).toBeInTheDocument()
  await animationsSettled()
  await expectNoAxeViolations(document.body, portalledPopupAxe)
})
