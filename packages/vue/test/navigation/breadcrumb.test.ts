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
