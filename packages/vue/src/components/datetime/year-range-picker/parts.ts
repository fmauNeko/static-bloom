import { YearRangePickerRoot, YearRangePickerHeader, YearRangePickerHeading, YearRangePickerPrev, YearRangePickerNext, YearRangePickerGrid, YearRangePickerGridBody, YearRangePickerGridRow, YearRangePickerCell, YearRangePickerCellTrigger } from 'reka-ui'
import { yearRangePicker } from '../../../theme/year-range-picker'
import { styled } from '../styled'
const ui = yearRangePicker()
export { YearRangePickerRoot as SbYearRangePickerRoot }
export const SbYearRangePickerHeader = styled(YearRangePickerHeader, ui.header())
export const SbYearRangePickerHeading = styled(YearRangePickerHeading, ui.heading())
export const SbYearRangePickerPrev = styled(YearRangePickerPrev, ui.nav(), { 'aria-label': 'Previous years' })
export const SbYearRangePickerNext = styled(YearRangePickerNext, ui.nav(), { 'aria-label': 'Next years' })
export const SbYearRangePickerGrid = styled(YearRangePickerGrid, ui.grid())
export const SbYearRangePickerGridBody = styled(YearRangePickerGridBody, ui.gridBody())
export const SbYearRangePickerGridRow = styled(YearRangePickerGridRow, ui.gridRow())
export const SbYearRangePickerCell = styled(YearRangePickerCell, ui.cell())
export const SbYearRangePickerCellTrigger = styled(YearRangePickerCellTrigger, ui.cellTrigger())
