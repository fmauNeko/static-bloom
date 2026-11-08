import {
  DateRangePickerRoot,
  DateRangePickerAnchor,
  DateRangePickerArrow,
  DateRangePickerCalendar,
  DateRangePickerCellTrigger,
  DateRangePickerClose,
  DateRangePickerContent,
  DateRangePickerField,
  DateRangePickerGrid,
  DateRangePickerGridBody,
  DateRangePickerGridHead,
  DateRangePickerGridRow,
  DateRangePickerHeadCell,
  DateRangePickerHeader,
  DateRangePickerHeading,
  DateRangePickerInput,
  DateRangePickerNext,
  DateRangePickerPrev,
  DateRangePickerTrigger,
} from 'reka-ui'
import { rangeCalendar } from '../../../theme/range-calendar'
import { dateRangePicker } from '../../../theme/date-range-picker'
import { styled, type StyledPart } from '../styled'
const cal = rangeCalendar()
const ui = dateRangePicker()
export {
  DateRangePickerRoot as SbDateRangePickerRoot,
  DateRangePickerAnchor as SbDateRangePickerAnchor,
}
export const SbDateRangePickerArrow: StyledPart<typeof DateRangePickerArrow> = styled(
  DateRangePickerArrow,
  ui.arrow(),
)
export const SbDateRangePickerCalendar: StyledPart<typeof DateRangePickerCalendar> = styled(
  DateRangePickerCalendar,
  cal.root(),
)
export { default as SbDateRangePickerCell } from '../range-calendar/SbRangeCalendarCell.vue'
export const SbDateRangePickerCellTrigger: StyledPart<typeof DateRangePickerCellTrigger> = styled(
  DateRangePickerCellTrigger,
  cal.cellTrigger(),
)
export const SbDateRangePickerClose: StyledPart<typeof DateRangePickerClose> = styled(
  DateRangePickerClose,
  cal.nav(),
  { 'aria-label': 'Close calendar' },
)
export const SbDateRangePickerContent: StyledPart<typeof DateRangePickerContent> = styled(
  DateRangePickerContent,
  ui.content(),
  { align: 'start', sideOffset: 8, 'aria-label': 'Choose dates' },
)
export const SbDateRangePickerField: StyledPart<typeof DateRangePickerField> = styled(
  DateRangePickerField,
  ui.root(),
)
export const SbDateRangePickerGrid: StyledPart<typeof DateRangePickerGrid> = styled(
  DateRangePickerGrid,
  cal.grid(),
)
export const SbDateRangePickerGridBody: StyledPart<typeof DateRangePickerGridBody> = styled(
  DateRangePickerGridBody,
  cal.gridBody(),
)
export const SbDateRangePickerGridHead: StyledPart<typeof DateRangePickerGridHead> = styled(
  DateRangePickerGridHead,
  cal.gridHead(),
)
export const SbDateRangePickerGridRow: StyledPart<typeof DateRangePickerGridRow> = styled(
  DateRangePickerGridRow,
  cal.gridRow(),
)
export const SbDateRangePickerHeadCell: StyledPart<typeof DateRangePickerHeadCell> = styled(
  DateRangePickerHeadCell,
  cal.headCell(),
)
export const SbDateRangePickerHeader: StyledPart<typeof DateRangePickerHeader> = styled(
  DateRangePickerHeader,
  cal.header(),
)
export const SbDateRangePickerHeading: StyledPart<typeof DateRangePickerHeading> = styled(
  DateRangePickerHeading,
  cal.heading(),
)
export const SbDateRangePickerInput: StyledPart<typeof DateRangePickerInput> = styled(
  DateRangePickerInput,
  ui.input(),
)
export const SbDateRangePickerNext: StyledPart<typeof DateRangePickerNext> = styled(
  DateRangePickerNext,
  cal.nav(),
  { 'aria-label': 'Next month' },
)
export const SbDateRangePickerPrev: StyledPart<typeof DateRangePickerPrev> = styled(
  DateRangePickerPrev,
  cal.nav(),
  { 'aria-label': 'Previous month' },
)
export const SbDateRangePickerTrigger: StyledPart<typeof DateRangePickerTrigger> = styled(
  DateRangePickerTrigger,
  ui.trigger(),
  { 'aria-label': 'Open calendar' },
)
