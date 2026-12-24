import { defineComponent, h } from 'vue'
import { expect, test } from 'vitest'
import { page } from 'vitest/browser'
import {
  SbNavbar,
  SbNavbarActions,
  SbNavbarBrand,
  SbNavbarLink,
} from '../../src/components/navigation'
import { expectNoAxeViolations, renderWithProvider } from '../helpers'

const Fixture = defineComponent({
  setup: () => () =>
    h(
      SbNavbar,
      { label: 'Console' },
      {
        brand: () => h(SbNavbarBrand, { href: '/' }, () => 'Relay'),
        default: () => [
          h(SbNavbarLink, { href: '/endpoints', current: true }, () => 'Endpoints'),
          h(SbNavbarLink, { href: '/audit' }, () => 'Audit'),
        ],
        actions: () => h(SbNavbarActions, {}, () => h('button', { type: 'button' }, 'Sign out')),
      },
    ),
})

test('navbar is a named landmark that marks the current link', async () => {
  await renderWithProvider(Fixture)
  const nav = page.getByRole('navigation', { name: 'Console' })
  await expect.element(nav.getByRole('link', { name: 'Relay' })).toHaveAttribute('href', '/')
  await expect
    .element(nav.getByRole('link', { name: 'Endpoints' }))
    .toHaveAttribute('aria-current', 'page')
  await expect.element(nav.getByRole('link', { name: 'Audit' })).not.toHaveAttribute('aria-current')
  await expect.element(nav.getByRole('button', { name: 'Sign out' })).toBeVisible()
})

test('navbar has no axe violations', async () => {
  const screen = await renderWithProvider(Fixture)
  await expectNoAxeViolations(screen.container)
})
