import { expect, test } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import { expectNoAxeViolations, renderWithProvider } from '../helpers'
import Fixture from './fixtures/AutocompleteFixture.vue'

test('autocomplete preserves arbitrary typed text in its model', async () => {
  await renderWithProvider(Fixture)
  await userEvent.fill(page.getByRole('combobox'), 'Custom hideout')
  await userEvent.keyboard('{Escape}')
  await expect.element(page.getByRole('status')).toHaveTextContent('Custom hideout')
  await expect.element(page.getByRole('combobox')).toHaveValue('Custom hideout')
})

test('autocomplete filters suggestions and exposes empty state', async () => {
  await renderWithProvider(Fixture)
  await userEvent.fill(page.getByRole('combobox'), 'Wat')
  await expect.element(page.getByRole('option', { name: 'Watson' })).toBeVisible()
  await expect.element(page.getByRole('option', { name: 'Westbrook' })).not.toBeInTheDocument()
  await userEvent.fill(page.getByRole('combobox'), 'unknown')
  await expect.element(page.getByText('No destinations found')).toBeVisible()
})

test('autocomplete selects a suggestion into text v-model', async () => {
  await renderWithProvider(Fixture)
  await userEvent.fill(page.getByRole('combobox'), 'Wat')
  await expect.element(page.getByRole('option', { name: 'Watson' })).toBeVisible()
  await userEvent.keyboard('{ArrowDown}{Enter}')
  await expect.element(page.getByRole('status')).toHaveTextContent('Watson')
})

test('autocomplete cancel clears text and returns focus', async () => {
  await renderWithProvider(Fixture)
  await userEvent.fill(page.getByRole('combobox'), 'Wat')
  await userEvent.click(page.getByRole('button', { name: 'Clear selection' }))
  await expect.element(page.getByRole('combobox')).toHaveValue('')
  await expect.element(page.getByRole('combobox')).toHaveFocus()
})

test('autocomplete open suggestions have accessible roles', async () => {
  await renderWithProvider(Fixture)
  await userEvent.click(page.getByRole('button', { name: 'Show options' }))
  await expect.element(page.getByRole('combobox')).toHaveAttribute('aria-expanded', 'true')
  await expect
    .element(page.getByRole('option', { name: 'Badlands' }))
    .toHaveAttribute('data-disabled')
  await expect
    .element(page.getByRole('option', { name: 'Badlands' }))
    .toHaveAttribute('aria-disabled', 'true')
  await expect
    .poll(
      () =>
        document.getAnimations().filter((animation) => animation.playState === 'running').length,
    )
    .toBe(0)
  // 'region': portalled popups sit outside the harness's landmarks; real apps render inside <main>.
  await expectNoAxeViolations(document.body, { disableRules: ['region'] })
})
