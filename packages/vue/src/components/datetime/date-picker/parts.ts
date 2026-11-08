import {
  DatePickerRoot,
  DatePickerAnchor,
  DatePickerArrow,
  DatePickerCalendar,
  DatePickerCellTrigger,
  DatePickerClose,
  DatePickerContent,
  DatePickerField,
  DatePickerGrid,
  DatePickerGridBody,
  DatePickerGridHead,
  DatePickerGridRow,
  DatePickerHeadCell,
  DatePickerHeader,
  DatePickerHeading,
  DatePickerInput,
  DatePickerNext,
  DatePickerPrev,
  DatePickerTrigger,
} from 'reka-ui'
import { calendar } from '../../../theme/calendar'
import { datePicker } from '../../../theme/date-picker'
import { styled, type StyledPart } from '../styled'
const cal = calendar()
const ui = datePicker()
export { DatePickerRoot as SbDatePickerRoot, DatePickerAnchor as SbDatePickerAnchor }
export const SbDatePickerArrow: StyledPart<typeof DatePickerArrow> = styled(
  DatePickerArrow,
  ui.arrow(),
)
export const SbDatePickerCalendar: StyledPart<typeof DatePickerCalendar> = styled(
  DatePickerCalendar,
  cal.root(),
)
export { default as SbDatePickerCell } from '../calendar/SbCalendarCell.vue'
export const SbDatePickerCellTrigger: StyledPart<typeof DatePickerCellTrigger> = styled(
  DatePickerCellTrigger,
  cal.cellTrigger(),
)
export const SbDatePickerClose: StyledPart<typeof DatePickerClose> = styled(
  DatePickerClose,
  cal.nav(),
  { 'aria-label': 'Close calendar' },
)
export const SbDatePickerContent: StyledPart<typeof DatePickerContent> = styled(
  DatePickerContent,
  ui.content(),
  { align: 'start', sideOffset: 8, 'aria-label': 'Choose date' },
)
export const SbDatePickerField: StyledPart<typeof DatePickerField> = styled(
  DatePickerField,
  ui.root(),
)
export const SbDatePickerGrid: StyledPart<typeof DatePickerGrid> = styled(
  DatePickerGrid,
  cal.grid(),
)
export const SbDatePickerGridBody: StyledPart<typeof DatePickerGridBody> = styled(
  DatePickerGridBody,
  cal.gridBody(),
)
export const SbDatePickerGridHead: StyledPart<typeof DatePickerGridHead> = styled(
  DatePickerGridHead,
  cal.gridHead(),
)
export const SbDatePickerGridRow: StyledPart<typeof DatePickerGridRow> = styled(
  DatePickerGridRow,
  cal.gridRow(),
)
export const SbDatePickerHeadCell: StyledPart<typeof DatePickerHeadCell> = styled(
  DatePickerHeadCell,
  cal.headCell(),
)
export const SbDatePickerHeader: StyledPart<typeof DatePickerHeader> = styled(
  DatePickerHeader,
  cal.header(),
)
export const SbDatePickerHeading: StyledPart<typeof DatePickerHeading> = styled(
  DatePickerHeading,
  cal.heading(),
)
export const SbDatePickerInput: StyledPart<typeof DatePickerInput> = styled(
  DatePickerInput,
  ui.input(),
)
export const SbDatePickerNext: StyledPart<typeof DatePickerNext> = styled(
  DatePickerNext,
  cal.nav(),
  { 'aria-label': 'Next month' },
)
export const SbDatePickerPrev: StyledPart<typeof DatePickerPrev> = styled(
  DatePickerPrev,
  cal.nav(),
  { 'aria-label': 'Previous month' },
)
export const SbDatePickerTrigger: StyledPart<typeof DatePickerTrigger> = styled(
  DatePickerTrigger,
  ui.trigger(),
  { 'aria-label': 'Open calendar' },
)
