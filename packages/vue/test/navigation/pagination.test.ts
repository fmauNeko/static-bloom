import { defineComponent, h, ref } from 'vue'
import { expect, test } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import {
  SbPagination,
  SbPaginationList,
  SbPaginationListItem,
  SbPaginationFirst,
  SbPaginationPrev,
  SbPaginationNext,
  SbPaginationLast,
  SbPaginationEllipsis,
} from '../../src/components/navigation'
import { renderWithProvider, expectNoAxeViolations } from '../helpers'

const Fixture = defineComponent({
  setup() {
    const current = ref(1)
    return () =>
      h(
        SbPagination,
        {
          page: current.value,
          'onUpdate:page': (value: number) => {
            current.value = value
          },
          total: 100,
          itemsPerPage: 10,
        },
        () =>
          h(SbPaginationList, {}, () => [
            h(SbPaginationFirst),
            h(SbPaginationPrev),
            ...[1, 2, 3].map((value) => h(SbPaginationListItem, { value })),
            h(SbPaginationEllipsis),
            h(SbPaginationNext),
            h(SbPaginationLast),
          ]),
      )
  },
})
test('pagination exposes current page and disables first/previous at the boundary', async () => {
  await renderWithProvider(Fixture)
  await expect
    .element(page.getByRole('button', { name: 'Page 1', exact: true }))
    .toHaveAttribute('aria-current', 'page')
  await expect.element(page.getByRole('button', { name: 'Previous Page' })).toBeDisabled()
})
test('pagination next updates v-model:page and aria-current', async () => {
  await renderWithProvider(Fixture)
  await userEvent.click(page.getByRole('button', { name: 'Next Page' }))
  await expect
    .element(page.getByRole('button', { name: 'Page 2', exact: true }))
    .toHaveAttribute('aria-current', 'page')
})
test('pagination numbered item selects its page', async () => {
  await renderWithProvider(Fixture)
  await userEvent.click(page.getByRole('button', { name: 'Page 3', exact: true }))
  await expect
    .element(page.getByRole('button', { name: 'Page 3', exact: true }))
    .toHaveAttribute('data-selected', 'true')
})
test('pagination last reaches the final page and disables next', async () => {
  await renderWithProvider(Fixture)
  await userEvent.click(page.getByRole('button', { name: 'Last Page' }))
  await expect.element(page.getByRole('button', { name: 'Next Page' })).toBeDisabled()
})
test('pagination navigation has no axe violations', async () => {
  const screen = await renderWithProvider(Fixture)
  await expect.element(page.getByRole('navigation', { name: 'Pagination' })).toBeVisible()
  await expectNoAxeViolations(screen.container)
})
