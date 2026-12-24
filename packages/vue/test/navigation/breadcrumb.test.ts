import { defineComponent, h } from 'vue'
import { expect, test } from 'vitest'
import { page } from 'vitest/browser'
import {
  SbBreadcrumb,
  SbBreadcrumbList,
  SbBreadcrumbItem,
  SbBreadcrumbLink,
  SbBreadcrumbPage,
  SbBreadcrumbSeparator,
  SbBreadcrumbEllipsis,
} from '../../src/components/navigation'
import { renderWithProvider, expectNoAxeViolations } from '../helpers'
const Fixture = defineComponent({
  setup: () => () =>
    h(SbBreadcrumb, {}, () =>
      h(SbBreadcrumbList, {}, () => [
        h(SbBreadcrumbItem, {}, () => h(SbBreadcrumbLink, { href: '/' }, () => 'City')),
        h(SbBreadcrumbSeparator),
        h(SbBreadcrumbItem, {}, () => h(SbBreadcrumbEllipsis)),
        h(SbBreadcrumbSeparator),
        h(SbBreadcrumbItem, {}, () => h(SbBreadcrumbPage, {}, () => 'Watson')),
      ]),
    ),
})
test('breadcrumb provides a named navigation landmark and current page', async () => {
  const screen = await renderWithProvider(Fixture)
  await expect.element(page.getByRole('navigation', { name: 'Breadcrumb' })).toBeVisible()
  expect(screen.container.querySelector('[aria-current="page"]')?.textContent).toBe('Watson')
})
test('breadcrumb has no axe violations', async () => {
  const screen = await renderWithProvider(Fixture)
  await expectNoAxeViolations(screen.container)
})

test('breadcrumb items render the trail with the last entry as the page', async () => {
  const screen = await renderWithProvider(SbBreadcrumb, {
    props: {
      label: 'Location',
      items: [{ label: 'Workspace', href: '/' }, { label: 'Region' }, { label: 'Endpoints' }],
    },
  })
  const trail = page.getByRole('navigation', { name: 'Location' })
  await expect.element(trail.getByRole('link')).toHaveTextContent('Workspace')
  expect(screen.container.querySelector('[aria-current="page"]')?.textContent).toBe('Endpoints')
  expect(screen.container.querySelectorAll('li[aria-hidden="true"]')).toHaveLength(2)
})
