import { defineComponent, h } from 'vue'
import { expect, test } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import {
  SbNavigationMenu,
  SbNavigationMenuList,
  SbNavigationMenuItem,
  SbNavigationMenuTrigger,
  SbNavigationMenuContent,
  SbNavigationMenuLink,
  SbNavigationMenuViewport,
  SbNavigationMenuIndicator,
} from '../../src/components/navigation'
import { renderWithProvider, expectNoAxeViolations } from '../helpers'
const Fixture = defineComponent({
  setup: () => () =>
    h(SbNavigationMenu, { delayDuration: 0, 'aria-label': 'City network' }, () => [
      h(SbNavigationMenuList, {}, () => [
        h(SbNavigationMenuItem, { value: 'districts' }, () => [
          h(SbNavigationMenuTrigger, {}, () => 'Districts'),
          h(SbNavigationMenuContent, {}, () =>
            h(SbNavigationMenuLink, { href: '#watson' }, () => 'Watson'),
          ),
        ]),
        h(SbNavigationMenuIndicator),
      ]),
      h(SbNavigationMenuViewport),
    ]),
})
test('navigation menu opens by keyboard and Escape returns focus', async () => {
  await renderWithProvider(Fixture)
  await userEvent.tab()
  await userEvent.keyboard('{Enter}')
  await expect.element(page.getByRole('link', { name: 'Watson' })).toBeVisible()
  await userEvent.keyboard('{ArrowDown}')
  await expect.element(page.getByRole('link', { name: 'Watson' })).toHaveFocus()
  await userEvent.keyboard('{Escape}')
  await expect.element(page.getByRole('button', { name: 'Districts' })).toHaveFocus()
  await expect
    .element(page.getByRole('button', { name: 'Districts' }))
    .toHaveAttribute('aria-expanded', 'false')
})
test('navigation menu opens on pointer hover', async () => {
  await renderWithProvider(Fixture)
  await userEvent.hover(page.getByRole('button', { name: 'Districts' }))
  await expect.element(page.getByRole('link', { name: 'Watson' })).toBeVisible()
})
test('open navigation menu has no axe violations', async () => {
  const screen = await renderWithProvider(Fixture)
  await userEvent.tab()
  await userEvent.keyboard('{Enter}')
  await expect.element(page.getByRole('link', { name: 'Watson' })).toBeVisible()
  await expectNoAxeViolations(screen.container)
})
