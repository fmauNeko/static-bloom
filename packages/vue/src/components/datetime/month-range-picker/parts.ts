import {
  MonthRangePickerRoot,
  MonthRangePickerHeader,
  MonthRangePickerHeading,
  MonthRangePickerPrev,
  MonthRangePickerNext,
  MonthRangePickerGrid,
  MonthRangePickerGridBody,
  MonthRangePickerGridRow,
  MonthRangePickerCell,
  MonthRangePickerCellTrigger,
} from 'reka-ui'
import { monthRangePicker } from '../../../theme/month-range-picker'
import { styled, type StyledPart } from '../styled'
const ui = monthRangePicker()
export { MonthRangePickerRoot as SbMonthRangePickerRoot }
export const SbMonthRangePickerHeader: StyledPart<typeof MonthRangePickerHeader> = styled(
  MonthRangePickerHeader,
  ui.header(),
)
export const SbMonthRangePickerHeading: StyledPart<typeof MonthRangePickerHeading> = styled(
  MonthRangePickerHeading,
  ui.heading(),
)
export const SbMonthRangePickerPrev: StyledPart<typeof MonthRangePickerPrev> = styled(
  MonthRangePickerPrev,
  ui.nav(),
  { 'aria-label': 'Previous year' },
)
export const SbMonthRangePickerNext: StyledPart<typeof MonthRangePickerNext> = styled(
  MonthRangePickerNext,
  ui.nav(),
  { 'aria-label': 'Next year' },
)
export const SbMonthRangePickerGrid: StyledPart<typeof MonthRangePickerGrid> = styled(
  MonthRangePickerGrid,
  ui.grid(),
)
export const SbMonthRangePickerGridBody: StyledPart<typeof MonthRangePickerGridBody> = styled(
  MonthRangePickerGridBody,
  ui.gridBody(),
)
export const SbMonthRangePickerGridRow: StyledPart<typeof MonthRangePickerGridRow> = styled(
  MonthRangePickerGridRow,
  ui.gridRow(),
)
export const SbMonthRangePickerCell: StyledPart<typeof MonthRangePickerCell> = styled(
  MonthRangePickerCell,
  ui.cell(),
)
export const SbMonthRangePickerCellTrigger: StyledPart<typeof MonthRangePickerCellTrigger> = styled(
  MonthRangePickerCellTrigger,
  ui.cellTrigger(),
)
