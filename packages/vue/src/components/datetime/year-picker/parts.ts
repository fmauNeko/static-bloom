import {
  YearPickerRoot,
  YearPickerHeader,
  YearPickerHeading,
  YearPickerPrev,
  YearPickerNext,
  YearPickerGrid,
  YearPickerGridBody,
  YearPickerGridRow,
  YearPickerCell,
  YearPickerCellTrigger,
} from 'reka-ui'
import { yearPicker } from '../../../theme/year-picker'
import { styled, type StyledPart } from '../styled'
const ui = yearPicker()
export { YearPickerRoot as SbYearPickerRoot }
export const SbYearPickerHeader: StyledPart<typeof YearPickerHeader> = styled(
  YearPickerHeader,
  ui.header(),
)
export const SbYearPickerHeading: StyledPart<typeof YearPickerHeading> = styled(
  YearPickerHeading,
  ui.heading(),
)
export const SbYearPickerPrev: StyledPart<typeof YearPickerPrev> = styled(
  YearPickerPrev,
  ui.nav(),
  { 'aria-label': 'Previous years' },
)
export const SbYearPickerNext: StyledPart<typeof YearPickerNext> = styled(
  YearPickerNext,
  ui.nav(),
  { 'aria-label': 'Next years' },
)
export const SbYearPickerGrid: StyledPart<typeof YearPickerGrid> = styled(YearPickerGrid, ui.grid())
export const SbYearPickerGridBody: StyledPart<typeof YearPickerGridBody> = styled(
  YearPickerGridBody,
  ui.gridBody(),
)
export const SbYearPickerGridRow: StyledPart<typeof YearPickerGridRow> = styled(
  YearPickerGridRow,
  ui.gridRow(),
)
export const SbYearPickerCell: StyledPart<typeof YearPickerCell> = styled(YearPickerCell, ui.cell())
export const SbYearPickerCellTrigger: StyledPart<typeof YearPickerCellTrigger> = styled(
  YearPickerCellTrigger,
  ui.cellTrigger(),
)
