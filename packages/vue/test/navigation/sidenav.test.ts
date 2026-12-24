import { defineComponent, h } from 'vue'
import { expect, test } from 'vitest'
import { page } from 'vitest/browser'
import {
  SbSidenav,
  SbSidenavGroup,
  SbSidenavItem,
  SbSidenavLink,
  SbSidenavList,
} from '../../src/components/navigation'
import { expectNoAxeViolations, renderWithProvider } from '../helpers'

const Fixture = defineComponent({
  setup: () => () =>
    h(SbSidenav, { label: 'Workspace routes' }, () => [
      h(SbSidenavGroup, { label: 'Traffic' }, () =>
        h(SbSidenavList, {}, () => [
          h(SbSidenavItem, {}, () =>
            h(SbSidenavLink, { href: '#routes', current: true }, () => 'Routes'),
          ),
          h(SbSidenavItem, {}, () => h(SbSidenavLink, { href: '#limits' }, () => 'Rate limits')),
        ]),
      ),
    ]),
})

test('sidenav groups are named by their heading and mark the current link', async () => {
  await renderWithProvider(Fixture)
  const group = page.getByRole('group', { name: 'Traffic' })
  await expect
    .element(group.getByRole('link', { name: 'Routes' }))
    .toHaveAttribute('aria-current', 'page')
  await expect.element(group.getByRole('listitem')).toHaveLength(2)
})

test('sidenav items render a list of links', async () => {
  await renderWithProvider(SbSidenav, {
    props: {
      label: 'Library',
      items: [
        { href: '#actions', label: 'Controls' },
        { href: '#navigation', label: 'Wayfinding', current: true },
      ],
    },
  })
  const nav = page.getByRole('navigation', { name: 'Library' })
  await expect.element(nav.getByRole('listitem')).toHaveLength(2)
  await expect
    .element(nav.getByRole('link', { name: 'Wayfinding' }))
    .toHaveAttribute('aria-current', 'page')
})

test('sidenav has no axe violations', async () => {
  const screen = await renderWithProvider(Fixture)
  await expectNoAxeViolations(screen.container)
})
