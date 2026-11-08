import { expect, test } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import { expectNoAxeViolations, renderWithProvider } from '../helpers'
import HoverCardFixture from './fixtures/HoverCardFixture.vue'
import { animationsSettled, portalledPopupAxe } from './utils'

const trigger = () => page.getByRole('link', { name: 'Mantis blades' })
const card = () => page.getByText('Arm cyberware, tier 5, 3200 eddies.')

test('hovering the trigger opens the card and moving away closes it', async () => {
  await renderWithProvider(HoverCardFixture)
  await userEvent.hover(trigger())
  await expect.element(card()).toBeVisible()
  await userEvent.hover(page.getByText('Away from the card'))
  await expect.element(card()).not.toBeInTheDocument()
})

test('keyboard focus on the trigger opens the hover card', async () => {
  await renderWithProvider(HoverCardFixture)
  await userEvent.tab()
  await expect.element(trigger()).toHaveFocus()
  await expect.element(card()).toBeVisible()
})

test('open hover card has no axe violations', async () => {
  await renderWithProvider(HoverCardFixture)
  await userEvent.hover(trigger())
  await expect.element(card()).toBeVisible()
  await animationsSettled()
  await expectNoAxeViolations(document.body, portalledPopupAxe)
})
