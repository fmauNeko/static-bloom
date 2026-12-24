<script setup lang="ts" generic="Row">
import type { HTMLAttributes } from 'vue'
import { computed } from 'vue'
import { dataTableSlots } from '../../../theme/data-table'
import { SbTableCaption } from '../table'
import type { SbColumn, SbSort } from '../../../types'
import SbTable from '../table/SbTable.vue'
import SbTableBody from '../table/SbTableBody.vue'
import SbTableCell from '../table/SbTableCell.vue'
import SbTableHead from '../table/SbTableHead.vue'
import SbTableHeader from '../table/SbTableHeader.vue'
import SbTableRow from '../table/SbTableRow.vue'

export interface SbDataTableProps<Row> {
  readonly class?: HTMLAttributes['class']

  readonly caption: string
  readonly rows: readonly Row[]
  readonly columns: readonly SbColumn<Row>[]
  readonly rowKey: (row: Row) => string | number
  readonly emptyText?: string
  readonly striped?: boolean
  readonly hover?: boolean
  readonly compact?: boolean
}
const props = withDefaults(defineProps<SbDataTableProps<Row>>(), { emptyText: 'No rows' })
const sort = defineModel<SbSort>('sort')
const activeColumn = computed(() =>
  props.columns.find((column) => column.sortable && column.key === sort.value?.key),
)
const sortedRows = computed(() => {
  const column = activeColumn.value
  if (!column || !sort.value) return props.rows
  const direction = sort.value.direction === 'ascending' ? 1 : -1
  return [...props.rows].sort(
    (left, right) =>
      direction *
      (column.compare
        ? column.compare(left, right)
        : compareValues(column.cell(left), column.cell(right))),
  )
})
function compareValues(left: string | number, right: string | number) {
  if (typeof left === 'number' && typeof right === 'number') return left - right
  return String(left).localeCompare(String(right), undefined, { numeric: true })
}
function sortOf(column: SbColumn<Row>) {
  if (!column.sortable) return undefined
  return column.key === activeColumn.value?.key ? sort.value?.direction : 'none'
}
function toggle(key: string) {
  sort.value = {
    key,
    direction:
      sort.value?.key === key && sort.value.direction === 'ascending' ? 'descending' : 'ascending',
  }
}
</script>
<template>
  <SbTable
    :class="props.class"
    role="region"
    :aria-label="caption"
    tabindex="0"
    :striped="striped"
    :hover="hover"
    :compact="compact"
  >
    <SbTableCaption>{{ caption }}</SbTableCaption>
    <SbTableHeader>
      <SbTableRow>
        <SbTableHead v-for="column in columns" :key="column.key" :sort="sortOf(column)">
          <button
            v-if="column.sortable"
            type="button"
            :class="dataTableSlots.sort"
            @click="toggle(column.key)"
          >
            {{ column.label }}
          </button>
          <template v-else>{{ column.label }}</template>
        </SbTableHead>
      </SbTableRow>
    </SbTableHeader>
    <SbTableBody>
      <SbTableRow v-for="row in sortedRows" :key="rowKey(row)">
        <SbTableCell v-for="column in columns" :key="column.key">
          <slot name="cell" :row="row" :column="column">{{ column.cell(row) }}</slot>
        </SbTableCell>
      </SbTableRow>
      <SbTableRow v-if="!rows.length">
        <SbTableCell :colspan="columns.length" :class="dataTableSlots.empty">{{
          emptyText
        }}</SbTableCell>
      </SbTableRow>
    </SbTableBody>
  </SbTable>
</template>
