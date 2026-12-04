import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { userEvent } from 'vitest/browser'
import SbFlavorSelect from '../../src/foundations/SbFlavorSelect.vue'
import type { useFlavor } from '../../src/foundations/useFlavor'
import { expectNoAxeViolations, renderWithProvider } from '../helpers'

const STORAGE_KEY = 'static-bloom:flavor'
const html = document.documentElement
const NAMES = ['Auto', 'Dusk', 'Midnight', 'Blackout', 'Daybreak']

function resetHtml(): void {
  localStorage.removeItem(STORAGE_KEY)
  delete html.dataset['flavor']
  delete html.dataset['theme']
  html.style.colorScheme = ''
}

beforeEach(resetHtml)
afterEach(resetHtml)

test('renders a labelled group with 5 pressable options and accessible names', async () => {
  const screen = await renderWithProvider(SbFlavorSelect)
  await expect.element(screen.getByRole('group', { name: 'Flavor' })).toBeInTheDocument()
  for (const name of NAMES) {
    await expect.element(screen.getByRole('button', { name })).toBeVisible()
  }
  expect(screen.container.querySelector('select')).toBeNull()
  await expect
    .element(screen.getByRole('button', { name: 'Auto' }))
    .toHaveAttribute('aria-pressed', 'true')
})

test('clicking an option sets the flavor on <html>', async () => {
  const screen = await renderWithProvider(SbFlavorSelect)
  await userEvent.click(screen.getByRole('button', { name: 'Blackout' }))
  await expect
    .element(screen.getByRole('button', { name: 'Blackout' }))
    .toHaveAttribute('aria-pressed', 'true')
  await expect
    .element(screen.getByRole('button', { name: 'Auto' }))
    .toHaveAttribute('aria-pressed', 'false')
  expect(html.dataset['flavor']).toBe('blackout')
  expect(html.dataset['theme']).toBe('dark')
  expect(localStorage.getItem(STORAGE_KEY)).toBe('blackout')
})

test('Space selects an option and pressing it again never clears the selection', async () => {
  const screen = await renderWithProvider(SbFlavorSelect)
  await userEvent.click(screen.getByRole('button', { name: 'Auto' }))
  await userEvent.keyboard('{ArrowRight} ')
  await expect
    .element(screen.getByRole('button', { name: 'Dusk' }))
    .toHaveAttribute('aria-pressed', 'true')
  await userEvent.keyboard(' ')
  await expect
    .element(screen.getByRole('button', { name: 'Dusk' }))
    .toHaveAttribute('aria-pressed', 'true')
  expect(html.dataset['flavor']).toBe('dusk')
})

test('update:modelValue carries the picked flavor and stays silent on a second press', async () => {
  // Typed as useFlavor's setFlavor, so the payload type must be a flavor, never undefined.
  const update = vi.fn<ReturnType<typeof useFlavor>['setFlavor']>()
  const screen = await renderWithProvider(SbFlavorSelect, {
    props: { 'onUpdate:modelValue': update },
  })
  const dusk = screen.getByRole('button', { name: 'Dusk' })
  await userEvent.click(dusk)
  await userEvent.click(dusk)
  expect(update.mock.calls).toEqual([['dusk']])
})

test('arrow keys move focus (roving) and Enter selects the focused flavor', async () => {
  const screen = await renderWithProvider(SbFlavorSelect)
  const auto = screen.getByRole('button', { name: 'Auto' })
  await userEvent.click(auto)
  await userEvent.keyboard('{ArrowRight}')
  await expect.element(screen.getByRole('button', { name: 'Dusk' })).toHaveFocus()
  await userEvent.keyboard('{ArrowRight}{ArrowRight}{ArrowRight}')
  await expect.element(screen.getByRole('button', { name: 'Daybreak' })).toHaveFocus()
  await userEvent.keyboard('{Enter}')
  await expect
    .element(screen.getByRole('button', { name: 'Daybreak' }))
    .toHaveAttribute('aria-pressed', 'true')
  expect(html.dataset['flavor']).toBe('daybreak')
  expect(html.dataset['theme']).toBe('light')
})

test('showLabels renders visible text labels; sizes change the root data-size', async () => {
  const screen = await renderWithProvider(SbFlavorSelect, {
    props: { showLabels: true, size: 'sm' },
  })
  await expect.element(screen.getByText('Midnight', { exact: true })).toBeVisible()
  const group = screen.getByRole('group', { name: 'Flavor' })
  await expect.element(group).toHaveAttribute('data-size', 'sm')
  await screen.rerender({ size: 'md' })
  await expect.element(group).toHaveAttribute('data-size', 'md')
})

test.each(['dusk', 'midnight', 'blackout', 'daybreak'])(
  'passes axe with and without labels in %s',
  async (flavor) => {
    localStorage.setItem(STORAGE_KEY, flavor)
    const compact = await renderWithProvider(SbFlavorSelect)
    await expectNoAxeViolations(compact.container)
    await compact.unmount()
    const labelled = await renderWithProvider(SbFlavorSelect, { props: { showLabels: true } })
    await expectNoAxeViolations(labelled.container)
  },
)
