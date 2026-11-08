import { MonthRangePickerRoot, MonthRangePickerHeader, MonthRangePickerHeading, MonthRangePickerPrev, MonthRangePickerNext, MonthRangePickerGrid, MonthRangePickerGridBody, MonthRangePickerGridRow, MonthRangePickerCell, MonthRangePickerCellTrigger } from 'reka-ui'
import { monthRangePicker } from '../../../theme/month-range-picker'
import { styled } from '../styled'
const ui = monthRangePicker()
export { MonthRangePickerRoot as SbMonthRangePickerRoot }
export const SbMonthRangePickerHeader = styled(MonthRangePickerHeader, ui.header())
export const SbMonthRangePickerHeading = styled(MonthRangePickerHeading, ui.heading())
export const SbMonthRangePickerPrev = styled(MonthRangePickerPrev, ui.nav(), { 'aria-label': 'Previous year' })
export const SbMonthRangePickerNext = styled(MonthRangePickerNext, ui.nav(), { 'aria-label': 'Next year' })
export const SbMonthRangePickerGrid = styled(MonthRangePickerGrid, ui.grid())
export const SbMonthRangePickerGridBody = styled(MonthRangePickerGridBody, ui.gridBody())
export const SbMonthRangePickerGridRow = styled(MonthRangePickerGridRow, ui.gridRow())
export const SbMonthRangePickerCell = styled(MonthRangePickerCell, ui.cell())
export const SbMonthRangePickerCellTrigger = styled(MonthRangePickerCellTrigger, ui.cellTrigger())
