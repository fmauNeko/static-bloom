import type { ComputedRef, InjectionKey } from 'vue'
import type { table } from '../../../theme/table'

export type TableUi = ReturnType<typeof table>
export const TABLE_UI: InjectionKey<ComputedRef<TableUi>> = Symbol('SbTableUi')
