import { expect, test } from 'vitest'
import { userEvent } from 'vitest/browser'
import { defineComponent, h, ref } from 'vue'
import { SbDataTable } from '../../src/components/actions'
import { expectNoAxeViolations, renderWithProvider } from '../helpers'
import type { SbColumn, SbSort } from '../../src/types'

interface Zone {
  readonly name: string
  readonly time: number
}
const rows: readonly Zone[] = [
  { name: 'Circuit', time: 23 },
  { name: 'Arc', time: 7 },
]
const columns: readonly SbColumn<Zone>[] = [
  { key: 'name', label: 'Zone', cell: (row) => row.name },
  { key: 'time', label: 'Latency (ms)', cell: (row) => row.time, sortable: true },
]

test('SbDataTable sorts by a column and reflects the state in aria-sort', async () => {
  const sort = ref<SbSort>()
  const Table = defineComponent({
    setup: () => () =>
      h(SbDataTable<Zone>, {
        caption: 'Observed latency',
        rows,
        columns,
        rowKey: (row: Zone) => row.name,
        sort: sort.value,
        'onUpdate:sort': (next: SbSort | undefined) => (sort.value = next),
      }),
  })
  const screen = await renderWithProvider(Table)
  const table = screen.getByRole('table', { name: 'Observed latency' })
  const header = table.getByRole('columnheader', { name: 'Latency (ms)' })
  await expect.element(header).toHaveAttribute('aria-sort', 'none')
  await userEvent.tab()
  await expect.element(screen.getByRole('region', { name: 'Observed latency' })).toHaveFocus()
  await userEvent.tab()
  await userEvent.keyboard('{Enter}')
  await expect.element(header).toHaveAttribute('aria-sort', 'ascending')
  await expect
    .element(table.getByRole('row').nth(1).getByRole('cell').first())
    .toHaveTextContent('Arc')
  await header.getByRole('button').click()
  await expect.element(header).toHaveAttribute('aria-sort', 'descending')
  expect(sort.value).toEqual({ key: 'time', direction: 'descending' })
  await expectNoAxeViolations(screen.container)
})

test('SbDataTable shows the empty text when there are no rows', async () => {
  const screen = await renderWithProvider(SbDataTable, {
    props: {
      caption: 'Pending',
      rows: [],
      columns,
      rowKey: (row: Zone) => row.name,
      emptyText: 'No measurements pending',
    },
  })
  await expect.element(screen.getByRole('cell', { name: 'No measurements pending' })).toBeVisible()
})
