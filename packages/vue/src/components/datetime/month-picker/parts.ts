import {
  MonthPickerRoot,
  MonthPickerHeader,
  MonthPickerHeading,
  MonthPickerPrev,
  MonthPickerNext,
  MonthPickerGrid,
  MonthPickerGridBody,
  MonthPickerGridRow,
  MonthPickerCell,
  MonthPickerCellTrigger,
} from 'reka-ui'
import { monthPicker } from '../../../theme/month-picker'
import { styled, type StyledPart } from '../styled'
const ui = monthPicker()
export { MonthPickerRoot as SbMonthPickerRoot }
export const SbMonthPickerHeader: StyledPart<typeof MonthPickerHeader> = styled(
  MonthPickerHeader,
  ui.header(),
)
export const SbMonthPickerHeading: StyledPart<typeof MonthPickerHeading> = styled(
  MonthPickerHeading,
  ui.heading(),
)
export const SbMonthPickerPrev: StyledPart<typeof MonthPickerPrev> = styled(
  MonthPickerPrev,
  ui.nav(),
  { 'aria-label': 'Previous year' },
)
export const SbMonthPickerNext: StyledPart<typeof MonthPickerNext> = styled(
  MonthPickerNext,
  ui.nav(),
  { 'aria-label': 'Next year' },
)
export const SbMonthPickerGrid: StyledPart<typeof MonthPickerGrid> = styled(
  MonthPickerGrid,
  ui.grid(),
)
export const SbMonthPickerGridBody: StyledPart<typeof MonthPickerGridBody> = styled(
  MonthPickerGridBody,
  ui.gridBody(),
)
export const SbMonthPickerGridRow: StyledPart<typeof MonthPickerGridRow> = styled(
  MonthPickerGridRow,
  ui.gridRow(),
)
export const SbMonthPickerCell: StyledPart<typeof MonthPickerCell> = styled(
  MonthPickerCell,
  ui.cell(),
)
export const SbMonthPickerCellTrigger: StyledPart<typeof MonthPickerCellTrigger> = styled(
  MonthPickerCellTrigger,
  ui.cellTrigger(),
)
