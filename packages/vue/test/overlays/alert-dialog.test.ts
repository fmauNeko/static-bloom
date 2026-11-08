import { expect, test } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import { expectNoAxeViolations, renderWithProvider } from '../helpers'
import AlertDialogFixture from './fixtures/AlertDialogFixture.vue'
import { animationsSettled } from './utils'

const trigger = () => page.getByRole('button', { name: 'Delete save' })
const alertDialog = () => page.getByRole('alertdialog', { name: 'Delete save slot?' })

test('alert dialog exposes the alertdialog role with a description and focuses Cancel', async () => {
  await renderWithProvider(AlertDialogFixture)
  await userEvent.click(trigger())
  await expect.element(alertDialog()).toBeVisible()
  await expect
    .element(alertDialog())
    .toHaveAccessibleDescription('Slot 3 and its 41 hours of progress are erased.')
  await expect.element(page.getByRole('button', { name: 'Keep save' })).toHaveFocus()
})

test('pointer down outside keeps the alert dialog open; Escape closes it and restores focus', async () => {
  await renderWithProvider(AlertDialogFixture)
  await userEvent.click(trigger())
  await expect.element(alertDialog()).toBeVisible()
  await userEvent.click(page.elementLocator(document.body), { position: { x: 4, y: 4 } })
  await expect.element(alertDialog()).toBeVisible()
  await userEvent.keyboard('{Escape}')
  await expect.element(alertDialog()).not.toBeInTheDocument()
  await expect.element(trigger()).toHaveFocus()
})

test('the action runs its handler and closes the alert dialog', async () => {
  await renderWithProvider(AlertDialogFixture)
  await userEvent.click(trigger())
  await userEvent.click(page.getByRole('button', { name: 'Delete', exact: true }))
  await expect.element(alertDialog()).not.toBeInTheDocument()
  await expect
    .element(page.getByRole('status', { name: 'Save state' }))
    .toHaveTextContent('deleted')
})

test('open alert dialog has no axe violations', async () => {
  await renderWithProvider(AlertDialogFixture)
  await userEvent.click(trigger())
  await expect.element(alertDialog()).toBeVisible()
  await animationsSettled()
  await expectNoAxeViolations(document.body)
})
