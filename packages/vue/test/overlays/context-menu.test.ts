import { expect, test } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import { expectNoAxeViolations, renderWithProvider } from '../helpers'
import ContextMenuFixture from './fixtures/ContextMenuFixture.vue'
import { animationsSettled, box, portalledPopupAxe } from './utils'

const area = () => page.getByText('Mantis blades. Right-click for options.')
const menu = () => page.getByRole('menu').first()
const item = (name: string | RegExp) => page.getByRole('menuitem', { name })

async function openAt(x: number, y: number): Promise<void> {
  await userEvent.click(area(), { button: 'right', position: { x, y } })
  await expect.element(menu()).toBeVisible()
}

test('right-click opens the context menu next to the pointer', async () => {
  await renderWithProvider(ContextMenuFixture)
  await openAt(40, 30)
  const origin = box(area().element())
  await expect
    .poll(() => {
      const content = box(menu().element())
      const dx = content.left - (origin.left + 40)
      const dy = content.top - (origin.top + 30)
      return dx >= 0 && dx <= 4 && Math.abs(dy) <= 2
    })
    .toBe(true)
})

test('ArrowDown focuses the first item and Enter selects it', async () => {
  await renderWithProvider(ContextMenuFixture)
  await openAt(40, 30)
  await userEvent.keyboard('{ArrowDown}')
  await expect.element(item(/^Equip/)).toHaveFocus()
  await userEvent.keyboard('{Enter}')
  await expect.element(menu()).not.toBeInTheDocument()
  await expect
    .element(page.getByRole('status', { name: 'Selected action' }))
    .toHaveTextContent('equip')
})

test('ArrowRight opens the Move to submenu and ArrowLeft closes it again', async () => {
  await renderWithProvider(ContextMenuFixture)
  await openAt(40, 30)
  await userEvent.keyboard('{ArrowDown}{ArrowDown}{ArrowDown}')
  await expect.element(item('Move to')).toHaveFocus()
  await userEvent.keyboard('{ArrowRight}')
  await expect.element(item('Stash')).toHaveFocus()
  await userEvent.keyboard('{ArrowLeft}')
  await expect.element(item('Stash')).not.toBeInTheDocument()
  await expect.element(item('Move to')).toHaveFocus()
})

test('a checkbox item toggles its v-model', async () => {
  await renderWithProvider(ContextMenuFixture)
  await openAt(40, 30)
  await userEvent.click(page.getByRole('menuitemcheckbox', { name: 'Mark as junk' }))
  await expect.element(page.getByRole('status', { name: 'Junk' })).toHaveTextContent('true')
})

test('a radio item updates the radio group v-model', async () => {
  await renderWithProvider(ContextMenuFixture)
  await openAt(40, 30)
  await userEvent.click(page.getByRole('menuitemradio', { name: 'Sort by value' }))
  await expect.element(page.getByRole('status', { name: 'Sort' })).toHaveTextContent('value')
})

test('Escape closes the context menu', async () => {
  await renderWithProvider(ContextMenuFixture)
  await openAt(40, 30)
  await userEvent.keyboard('{Escape}')
  await expect.element(menu()).not.toBeInTheDocument()
})

test('open context menu has no axe violations', async () => {
  await renderWithProvider(ContextMenuFixture)
  await openAt(40, 30)
  await animationsSettled()
  await expectNoAxeViolations(document.body, portalledPopupAxe)
})
