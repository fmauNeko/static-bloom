import { expect, test } from 'vitest'
import { defineComponent, h } from 'vue'
import {
  SbTable,
  SbTableBody,
  SbTableCaption,
  SbTableCell,
  SbTableFooter,
  SbTableHead,
  SbTableHeader,
  SbTableRow,
} from '../../src/components/actions'
import { expectNoAxeViolations, renderWithProvider } from '../helpers'

const Harness = defineComponent({
  props: { striped: Boolean, compact: Boolean },
  setup: (props) => () =>
    h(SbTable, { striped: props.striped, compact: props.compact, hover: true }, () => [
      h(SbTableCaption, null, () => 'Operators'),
      h(SbTableHeader, null, () =>
        h(SbTableRow, null, () => [
          h(SbTableHead, { sort: 'ascending' }, () => 'Name'),
          h(SbTableHead, { sort: 'none' }, () => 'Rank'),
          h(SbTableHead, null, () => 'Status'),
        ]),
      ),
      h(SbTableBody, null, () => [
        h(SbTableRow, { selected: true }, () => [
          h(SbTableCell, null, () => 'Ada'),
          h(SbTableCell, null, () => '1'),
          h(SbTableCell, null, () => 'Active'),
        ]),
        h(SbTableRow, null, () => [
          h(SbTableCell, null, () => 'Bob'),
          h(SbTableCell, null, () => '2'),
          h(SbTableCell, null, () => 'Idle'),
        ]),
      ]),
      h(SbTableFooter, null, () =>
        h(SbTableRow, null, () => h(SbTableCell, { colspan: 3 }, () => '2 operators')),
      ),
    ]),
})

test('SbTable renders table semantics with sort state and caption', async () => {
  const screen = await renderWithProvider(Harness, { props: { striped: true } })
  await expect.element(screen.getByRole('table', { name: 'Operators' })).toBeVisible()
  expect(
    screen.getByRole('columnheader', { name: 'Name' }).element().getAttribute('aria-sort'),
  ).toBe('ascending')
  expect(
    screen.getByRole('columnheader', { name: 'Rank' }).element().getAttribute('aria-sort'),
  ).toBe('none')
  expect(
    screen.getByRole('columnheader', { name: 'Status' }).element().hasAttribute('aria-sort'),
  ).toBe(false)
  await expectNoAxeViolations(screen.container)
})

test('SbTableRow marks the selected row and compact shrinks the cell padding', async () => {
  const regular = await renderWithProvider(Harness)
  const row = regular.getByRole('row', { name: /Ada/ }).element()
  expect(row.hasAttribute('data-selected')).toBe(true)
  expect(row.getAttribute('aria-selected')).toBe('true')
  const regularHeight = regular
    .getByRole('cell', { name: 'Bob' })
    .element()
    .getBoundingClientRect().height
  regular.unmount()
  const compact = await renderWithProvider(Harness, { props: { compact: true } })
  const compactHeight = compact
    .getByRole('cell', { name: 'Bob' })
    .element()
    .getBoundingClientRect().height
  expect(compactHeight).toBeLessThan(regularHeight)
})
