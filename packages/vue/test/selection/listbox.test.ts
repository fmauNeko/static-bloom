import { expect, test } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import { expectNoAxeViolations, renderWithProvider } from '../helpers'
import Fixture from './fixtures/ListboxFixture.vue'

test('listbox keyboard selects into single v-model', async () => {
  await renderWithProvider(Fixture)
  await userEvent.tab()
  await userEvent.keyboard('{ArrowDown}{Enter}')
  await expect.element(page.getByRole('status')).toHaveTextContent('"Silencer"')
  await expect
    .element(page.getByRole('option', { name: 'Silencer' }))
    .toHaveAttribute('aria-selected', 'true')
})

test('listbox supports multiple selection and toggles selected options', async () => {
  await renderWithProvider(Fixture, { props: { multiple: true } })
  await userEvent.click(page.getByRole('option', { name: 'Scope' }))
  await userEvent.click(page.getByRole('option', { name: 'Silencer' }))
  await expect.element(page.getByRole('status')).toHaveTextContent('["Scope","Silencer"]')
  await expect.element(page.getByRole('listbox')).toHaveAttribute('aria-multiselectable', 'true')
  await userEvent.click(page.getByRole('option', { name: 'Scope' }))
  await expect.element(page.getByRole('status')).toHaveTextContent('["Silencer"]')
})

test('listbox filter drives consumer filtering', async () => {
  await renderWithProvider(Fixture, { props: { filter: true } })
  await userEvent.fill(page.getByRole('textbox', { name: 'Filter mods' }), 'sil')
  await expect.element(page.getByRole('option', { name: 'Silencer' })).toBeVisible()
  await expect.element(page.getByRole('option', { name: 'Scope' })).not.toBeInTheDocument()
})

test('listbox typeahead skips disabled options', async () => {
  await renderWithProvider(Fixture)
  await userEvent.tab()
  await userEvent.keyboard('sil{Enter}')
  await expect.element(page.getByRole('status')).toHaveTextContent('"Silencer"')
})

test('listbox disabled root blocks selection', async () => {
  await renderWithProvider(Fixture, { props: { disabled: true } })
  await userEvent.click(page.getByRole('option', { name: 'Scope' }), { force: true })
  await expect.element(page.getByRole('status')).toHaveTextContent('null')
})

test('listbox groups and disabled options are accessible', async () => {
  await renderWithProvider(Fixture)
  await expect.element(page.getByRole('group', { name: 'Attachments' })).toBeVisible()
  await expect
    .element(page.getByRole('option', { name: 'Barrel' }))
    .toHaveAttribute('data-disabled')
  await expectNoAxeViolations(document.body)
})
