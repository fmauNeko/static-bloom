import { YearPickerRoot, YearPickerHeader, YearPickerHeading, YearPickerPrev, YearPickerNext, YearPickerGrid, YearPickerGridBody, YearPickerGridRow, YearPickerCell, YearPickerCellTrigger } from 'reka-ui'
import { yearPicker } from '../../../theme/year-picker'
import { styled } from '../styled'
const ui = yearPicker()
export { YearPickerRoot as SbYearPickerRoot }
export const SbYearPickerHeader = styled(YearPickerHeader, ui.header())
export const SbYearPickerHeading = styled(YearPickerHeading, ui.heading())
export const SbYearPickerPrev = styled(YearPickerPrev, ui.nav(), { 'aria-label': 'Previous years' })
export const SbYearPickerNext = styled(YearPickerNext, ui.nav(), { 'aria-label': 'Next years' })
export const SbYearPickerGrid = styled(YearPickerGrid, ui.grid())
export const SbYearPickerGridBody = styled(YearPickerGridBody, ui.gridBody())
export const SbYearPickerGridRow = styled(YearPickerGridRow, ui.gridRow())
export const SbYearPickerCell = styled(YearPickerCell, ui.cell())
export const SbYearPickerCellTrigger = styled(YearPickerCellTrigger, ui.cellTrigger())
