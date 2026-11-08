import { expect, test } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import { expectNoAxeViolations, renderWithProvider } from '../helpers'
import DialogFixture from './fixtures/DialogFixture.vue'
import { animationsSettled, box } from './utils'

const trigger = () => page.getByRole('button', { name: 'Open job offer' })
const dialog = () => page.getByRole('dialog', { name: 'Job offer' })

test('dialog opens from its trigger as a labelled, described dialog and focuses its first field', async () => {
  await renderWithProvider(DialogFixture)
  await userEvent.click(trigger())
  await expect.element(dialog()).toBeVisible()
  await expect.element(dialog()).toHaveAccessibleDescription('Regina needs a netrunner in Watson.')
  await expect.element(page.getByRole('textbox', { name: 'Callsign' })).toHaveFocus()
})

test('Escape closes a keyboard-opened dialog, syncs v-model and returns focus to the trigger', async () => {
  await renderWithProvider(DialogFixture)
  await userEvent.tab()
  await userEvent.keyboard('{Enter}')
  await expect.element(dialog()).toBeVisible()
  await expect.element(page.getByText('open', { exact: true })).toBeInTheDocument()
  await userEvent.keyboard('{Escape}')
  await expect.element(dialog()).not.toBeInTheDocument()
  await expect.element(trigger()).toHaveFocus()
  await expect
    .element(page.getByRole('status', { name: 'Dialog state' }))
    .toHaveTextContent('closed')
})

test('Tab and Shift+Tab stay trapped inside the open dialog', async () => {
  await renderWithProvider(DialogFixture)
  await userEvent.click(trigger())
  const field = page.getByRole('textbox', { name: 'Callsign' })
  const close = page.getByRole('button', { name: 'Close' })
  await expect.element(field).toHaveFocus()
  await userEvent.tab()
  await userEvent.tab()
  await userEvent.tab()
  await expect.element(close).toHaveFocus()
  await userEvent.tab()
  await expect.element(field).toHaveFocus()
  await userEvent.tab({ shift: true })
  await expect.element(close).toHaveFocus()
})

test('the close button uses its accessible label and closes the dialog', async () => {
  await renderWithProvider(DialogFixture, { props: { closeLabel: 'Dismiss offer' } })
  await userEvent.click(trigger())
  await userEvent.click(page.getByRole('button', { name: 'Dismiss offer' }))
  await expect.element(dialog()).not.toBeInTheDocument()
})

test('showClose=false renders no close button', async () => {
  await renderWithProvider(DialogFixture, { props: { showClose: false } })
  await userEvent.click(trigger())
  await expect.element(dialog()).toBeVisible()
  await expect.element(page.getByRole('button', { name: 'Close' })).not.toBeInTheDocument()
})

test('pointer down on the backdrop dismisses the dialog', async () => {
  await renderWithProvider(DialogFixture)
  await userEvent.click(trigger())
  await expect.element(dialog()).toBeVisible()
  await userEvent.click(page.elementLocator(document.body), { position: { x: 4, y: 4 } })
  await expect.element(dialog()).not.toBeInTheDocument()
})

test.each([
  ['sm', 384],
  ['md', 512],
  ['lg', 768],
  ['xl', 1024],
  ['full', 1280],
] as const)('size %s sets the dialog width to %ipx on a 1280px viewport', async (size, width) => {
  await page.viewport(1280, 900)
  await renderWithProvider(DialogFixture, { props: { size } })
  await userEvent.click(trigger())
  await expect.poll(() => box(dialog().element()).width).toBe(width)
})

test('open dialog has no axe violations', async () => {
  await renderWithProvider(DialogFixture)
  await userEvent.click(trigger())
  await expect.element(dialog()).toBeVisible()
  await animationsSettled()
  await expectNoAxeViolations(document.body)
})
