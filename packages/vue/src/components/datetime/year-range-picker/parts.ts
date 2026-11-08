import {
  YearRangePickerRoot,
  YearRangePickerHeader,
  YearRangePickerHeading,
  YearRangePickerPrev,
  YearRangePickerNext,
  YearRangePickerGrid,
  YearRangePickerGridBody,
  YearRangePickerGridRow,
  YearRangePickerCell,
  YearRangePickerCellTrigger,
} from 'reka-ui'
import { yearRangePicker } from '../../../theme/year-range-picker'
import { styled, type StyledPart } from '../styled'
const ui = yearRangePicker()
export { YearRangePickerRoot as SbYearRangePickerRoot }
export const SbYearRangePickerHeader: StyledPart<typeof YearRangePickerHeader> = styled(
  YearRangePickerHeader,
  ui.header(),
)
export const SbYearRangePickerHeading: StyledPart<typeof YearRangePickerHeading> = styled(
  YearRangePickerHeading,
  ui.heading(),
)
export const SbYearRangePickerPrev: StyledPart<typeof YearRangePickerPrev> = styled(
  YearRangePickerPrev,
  ui.nav(),
  { 'aria-label': 'Previous years' },
)
export const SbYearRangePickerNext: StyledPart<typeof YearRangePickerNext> = styled(
  YearRangePickerNext,
  ui.nav(),
  { 'aria-label': 'Next years' },
)
export const SbYearRangePickerGrid: StyledPart<typeof YearRangePickerGrid> = styled(
  YearRangePickerGrid,
  ui.grid(),
)
export const SbYearRangePickerGridBody: StyledPart<typeof YearRangePickerGridBody> = styled(
  YearRangePickerGridBody,
  ui.gridBody(),
)
export const SbYearRangePickerGridRow: StyledPart<typeof YearRangePickerGridRow> = styled(
  YearRangePickerGridRow,
  ui.gridRow(),
)
export const SbYearRangePickerCell: StyledPart<typeof YearRangePickerCell> = styled(
  YearRangePickerCell,
  ui.cell(),
)
export const SbYearRangePickerCellTrigger: StyledPart<typeof YearRangePickerCellTrigger> = styled(
  YearRangePickerCellTrigger,
  ui.cellTrigger(),
)
