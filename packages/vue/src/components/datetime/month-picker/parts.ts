import { MonthPickerRoot, MonthPickerHeader, MonthPickerHeading, MonthPickerPrev, MonthPickerNext, MonthPickerGrid, MonthPickerGridBody, MonthPickerGridRow, MonthPickerCell, MonthPickerCellTrigger } from 'reka-ui'
import { monthPicker } from '../../../theme/month-picker'
import { styled } from '../styled'
const ui = monthPicker()
export { MonthPickerRoot as SbMonthPickerRoot }
export const SbMonthPickerHeader = styled(MonthPickerHeader, ui.header())
export const SbMonthPickerHeading = styled(MonthPickerHeading, ui.heading())
export const SbMonthPickerPrev = styled(MonthPickerPrev, ui.nav(), { 'aria-label': 'Previous year' })
export const SbMonthPickerNext = styled(MonthPickerNext, ui.nav(), { 'aria-label': 'Next year' })
export const SbMonthPickerGrid = styled(MonthPickerGrid, ui.grid())
export const SbMonthPickerGridBody = styled(MonthPickerGridBody, ui.gridBody())
export const SbMonthPickerGridRow = styled(MonthPickerGridRow, ui.gridRow())
export const SbMonthPickerCell = styled(MonthPickerCell, ui.cell())
export const SbMonthPickerCellTrigger = styled(MonthPickerCellTrigger, ui.cellTrigger())
