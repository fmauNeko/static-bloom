import { expect, test } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import { expectNoAxeViolations, renderWithProvider } from '../helpers'
import DrawerFixture from './fixtures/DrawerFixture.vue'
import { animationsSettled, box } from './utils'

const trigger = () => page.getByRole('button', { name: 'Open stash' })
const drawer = () => page.getByRole('dialog', { name: 'Stash' })

test('drawer opens from the keyboard as a described dialog; Escape closes it and restores focus', async () => {
  await renderWithProvider(DrawerFixture)
  await userEvent.tab()
  await userEvent.keyboard('{Enter}')
  await expect.element(drawer()).toBeVisible()
  await expect.element(drawer()).toHaveAccessibleDescription('12 of 40 slots used.')
  await userEvent.keyboard('{Escape}')
  await expect.element(drawer()).not.toBeInTheDocument()
  await expect.element(trigger()).toHaveFocus()
  await expect
    .element(page.getByRole('status', { name: 'Drawer state' }))
    .toHaveTextContent('closed')
})

test('the drawer close part closes the drawer', async () => {
  await renderWithProvider(DrawerFixture)
  await userEvent.click(trigger())
  await userEvent.click(page.getByRole('button', { name: 'Done' }))
  await expect.element(drawer()).not.toBeInTheDocument()
})

test.each([
  ['down', 'bottom', 900],
  ['up', 'top', 0],
  ['left', 'left', 0],
  ['right', 'right', 1280],
] as const)(
  'swipeDirection %s attaches the drawer to the %s edge',
  async (swipeDirection, edge, position) => {
    await page.viewport(1280, 900)
    await renderWithProvider(DrawerFixture, { props: { swipeDirection } })
    await userEvent.click(trigger())
    await expect.element(drawer()).toBeVisible()
    await expect.poll(() => box(drawer().element())[edge]).toBe(position)
  },
)

test('open drawer has no axe violations', async () => {
  await renderWithProvider(DrawerFixture)
  await userEvent.click(trigger())
  await expect.element(drawer()).toBeVisible()
  await animationsSettled()
  await expectNoAxeViolations(document.body)
})
