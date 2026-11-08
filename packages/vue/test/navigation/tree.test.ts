import { expect, test } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import TreeFixture from './fixtures/TreeFixture.vue'
import { renderWithProvider, expectNoAxeViolations } from '../helpers'
test('tree ArrowRight expands a branch and exposes child level', async () => {
  await renderWithProvider(TreeFixture)
  await userEvent.tab()
  await userEvent.keyboard('{ArrowRight}')
  await expect
    .element(page.getByRole('treeitem', { name: 'Overclock', exact: true }))
    .toHaveAttribute('aria-level', '2')
  await expect
    .element(page.getByRole('treeitem', { name: 'Intelligence', exact: true }))
    .toHaveAttribute('aria-expanded', 'true')
})
test('tree keyboard selects child and round trips model', async () => {
  await renderWithProvider(TreeFixture)
  await userEvent.tab()
  await userEvent.keyboard('{ArrowRight}{ArrowDown}{Enter}')
  await expect
    .element(page.getByRole('treeitem', { name: 'Overclock', exact: true }))
    .toHaveAttribute('aria-selected', 'true')
  await expect.element(page.getByRole('status')).toHaveTextContent('Overclock')
})
test('tree ArrowLeft collapses an expanded branch', async () => {
  await renderWithProvider(TreeFixture)
  await userEvent.tab()
  await userEvent.keyboard('{ArrowRight}{ArrowLeft}')
  await expect
    .element(page.getByRole('treeitem', { name: 'Intelligence', exact: true }))
    .toHaveAttribute('aria-expanded', 'false')
})
test('tree has no axe violations', async () => {
  const screen = await renderWithProvider(TreeFixture)
  await expectNoAxeViolations(screen.container)
})
