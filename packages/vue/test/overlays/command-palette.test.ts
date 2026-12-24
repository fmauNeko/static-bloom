import { expect, test } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import { expectNoAxeViolations, renderWithProvider } from '../helpers'
import CommandPaletteFixture from './fixtures/CommandPaletteFixture.vue'
import { animationsSettled } from './utils'

const trigger = () => page.getByRole('button', { name: 'Run command' })
const palette = () => page.getByRole('dialog', { name: 'Command palette' })
const search = () => page.getByRole('combobox', { name: 'Search commands' })

test('the trigger opens a described palette dialog with the search field focused', async () => {
  await renderWithProvider(CommandPaletteFixture)
  await userEvent.click(trigger())
  await expect.element(palette()).toHaveAccessibleDescription(/.+/)
  await expect.element(search()).toHaveFocus()
  await expect.element(page.getByText('open', { exact: true })).toBeInTheDocument()
})

test('a keyword filters the commands and Enter runs the arrowed-to command', async () => {
  await renderWithProvider(CommandPaletteFixture)
  await userEvent.click(trigger())
  await search().fill('shell')
  await expect.element(page.getByRole('option', { name: 'Open terminal' })).toBeVisible()
  await expect.element(page.getByRole('option', { name: 'Open settings' })).not.toBeInTheDocument()
  await userEvent.keyboard('{ArrowDown}{Enter}')
  await expect.element(palette()).not.toBeInTheDocument()
  await expect.element(page.getByRole('status', { name: 'Command' })).toHaveTextContent('terminal')
})

test('a query without matches announces the empty state', async () => {
  await renderWithProvider(CommandPaletteFixture)
  await userEvent.click(trigger())
  await search().fill('quantum')
  await expect.element(palette().getByRole('status')).toBeVisible()
})

test('closing the palette clears the query', async () => {
  await renderWithProvider(CommandPaletteFixture)
  await userEvent.click(trigger())
  await search().fill('shell')
  await userEvent.keyboard('{Escape}')
  await expect.element(palette()).not.toBeInTheDocument()
  await userEvent.click(trigger())
  await expect.element(search()).toHaveValue('')
})

test('open command palette has no axe violations', async () => {
  await renderWithProvider(CommandPaletteFixture)
  await userEvent.click(trigger())
  await expect.element(palette()).toBeVisible()
  await animationsSettled()
  await expectNoAxeViolations(document.body)
})
