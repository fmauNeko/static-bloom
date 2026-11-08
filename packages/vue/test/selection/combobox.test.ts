import { expect, test } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import { expectNoAxeViolations, renderWithProvider } from '../helpers'
import Fixture from './fixtures/ComboboxFixture.vue'

test('combobox keyboard opens navigates and selects a contact', async () => {
  await renderWithProvider(Fixture)
  await userEvent.click(page.getByRole('combobox'))
  await userEvent.keyboard('{ArrowDown}')
  await expect.element(page.getByRole('listbox')).toBeVisible()
  await userEvent.keyboard('{ArrowDown}{Enter}')
  await expect.element(page.getByRole('status')).toHaveTextContent('"Panam"')
})

test('combobox filters matching contact text', async () => {
  await renderWithProvider(Fixture)
  await userEvent.fill(page.getByRole('combobox'), 'Pan')
  await expect.element(page.getByRole('option', { name: 'Panam' })).toBeVisible()
  await expect.element(page.getByRole('option', { name: 'Judy' })).not.toBeInTheDocument()
})

test('combobox shows empty results', async () => {
  await renderWithProvider(Fixture)
  await userEvent.fill(page.getByRole('combobox'), 'missing')
  await expect.element(page.getByText('No contacts found')).toBeVisible()
})

test('combobox supports multiple v-model selections and selected ARIA', async () => {
  await renderWithProvider(Fixture, { props: { multiple: true } })
  await userEvent.click(page.getByRole('button', { name: 'Show options' }))
  await userEvent.click(page.getByRole('option', { name: 'Judy' }))
  await userEvent.click(page.getByRole('option', { name: 'Panam' }))
  await expect.element(page.getByRole('status')).toHaveTextContent('["Judy","Panam"]')
  await expect
    .element(page.getByRole('option', { name: 'Judy' }))
    .toHaveAttribute('aria-selected', 'true')
})

test('combobox Escape closes with focus on input', async () => {
  await renderWithProvider(Fixture)
  await userEvent.fill(page.getByRole('combobox'), 'Ju')
  await userEvent.keyboard('{Escape}')
  await expect.element(page.getByRole('combobox')).toHaveAttribute('aria-expanded', 'false')
  await expect.element(page.getByRole('combobox')).toHaveFocus()
})

test('combobox disabled item and open portal are accessible', async () => {
  await renderWithProvider(Fixture)
  await userEvent.click(page.getByRole('button', { name: 'Show options' }))
  await expect.element(page.getByRole('option', { name: 'Rogue' })).toHaveAttribute('data-disabled')
  await expect
    .element(page.getByRole('option', { name: 'Rogue' }))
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
