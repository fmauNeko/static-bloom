import { expect, test } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import { expectNoAxeViolations, renderWithProvider } from '../helpers'
import Fixture from './fixtures/SelectFixture.vue'

test('select opens with keyboard and exposes expanded listbox', async () => {
  await renderWithProvider(Fixture)
  const trigger = page.getByRole('combobox').element()
  await userEvent.tab()
  await userEvent.keyboard('{ArrowDown}')
  await expect.element(trigger).toHaveAttribute('aria-expanded', 'true')
  await expect.element(page.getByRole('listbox')).toBeVisible()
})

test('select skips disabled options and updates its model using keyboard', async () => {
  await renderWithProvider(Fixture)
  await userEvent.tab()
  await userEvent.keyboard('{ArrowDown}')
  await expect.element(page.getByRole('option', { name: 'Watson' })).toHaveFocus()
  await userEvent.keyboard('{ArrowDown}')
  await expect.element(page.getByRole('option', { name: 'Westbrook' })).toHaveFocus()
  await userEvent.keyboard('{Enter}')
  await expect
    .element(page.getByRole('status', { name: 'Selected district' }))
    .toHaveTextContent('westbrook')
})

test('select typeahead selects a matching district', async () => {
  await renderWithProvider(Fixture)
  await userEvent.tab()
  await userEvent.keyboard('{ArrowDown}')
  await expect.element(page.getByRole('option', { name: 'Watson' })).toHaveFocus()
  await userEvent.keyboard('b')
  await expect.element(page.getByRole('option', { name: 'Badlands' })).toHaveFocus()
  await userEvent.keyboard('{Enter}')
  await expect
    .element(page.getByRole('status', { name: 'Selected district' }))
    .toHaveTextContent('badlands')
})

test('select Escape returns focus to its trigger', async () => {
  await renderWithProvider(Fixture)
  await userEvent.click(page.getByRole('combobox'))
  await userEvent.keyboard('{Escape}')
  await expect.element(page.getByRole('combobox')).toHaveFocus()
  await expect.element(page.getByRole('combobox')).toHaveAttribute('aria-expanded', 'false')
})

test('select submits named values without creating a native select', async () => {
  await renderWithProvider(Fixture)
  const form = page.getByRole('form', { name: 'Spawn' }).element()
  expect(form).toBeInstanceOf(HTMLFormElement)
  if (!(form instanceof HTMLFormElement)) throw new TypeError('Expected form')
  expect(new FormData(form).get('district')).toBe('watson')
  expect(document.body.querySelector('select, datalist')).toBeNull()
})

test('select forwards invalid and disabled states', async () => {
  await renderWithProvider(Fixture, { props: { disabled: true, invalid: true } })
  await expect.element(page.getByRole('combobox')).toBeDisabled()
  await expect.element(page.getByRole('combobox')).toHaveAttribute('aria-invalid', 'true')
})

test.each(['popper', 'item-aligned'] as const)(
  'select %s open portal is accessible',
  async (position) => {
    await renderWithProvider(Fixture, { props: { position } })
    await userEvent.click(page.getByRole('combobox'))
    await expect.element(page.getByRole('option', { name: 'Watson' })).toHaveFocus()
    await expect
      .element(page.getByRole('option', { name: 'Watson' }))
      .toHaveAttribute('aria-selected', 'true')
    await expect
      .poll(
        () =>
          document.getAnimations().filter((animation) => animation.playState === 'running').length,
      )
      .toBe(0)
    // 'region': portalled popups sit outside the harness's landmarks; real apps render inside <main>.
    await expectNoAxeViolations(document.body, { disableRules: ['region'] })
  },
)
