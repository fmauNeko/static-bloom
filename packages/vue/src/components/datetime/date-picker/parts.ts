import { DatePickerRoot, DatePickerAnchor, DatePickerArrow, DatePickerCalendar, DatePickerCellTrigger, DatePickerClose, DatePickerContent, DatePickerField, DatePickerGrid, DatePickerGridBody, DatePickerGridHead, DatePickerGridRow, DatePickerHeadCell, DatePickerHeader, DatePickerHeading, DatePickerInput, DatePickerNext, DatePickerPrev, DatePickerTrigger } from 'reka-ui'
import { calendar } from '../../../theme/calendar'
import { datePicker } from '../../../theme/date-picker'
import { styled } from '../styled'
const cal = calendar()
const ui = datePicker()
export { DatePickerRoot as SbDatePickerRoot, DatePickerAnchor as SbDatePickerAnchor }
export const SbDatePickerArrow = styled(DatePickerArrow, ui.arrow())
export const SbDatePickerCalendar = styled(DatePickerCalendar, cal.root())
export { default as SbDatePickerCell } from '../calendar/SbCalendarCell.vue'
export const SbDatePickerCellTrigger = styled(DatePickerCellTrigger, cal.cellTrigger())
export const SbDatePickerClose = styled(DatePickerClose, cal.nav(), { 'aria-label': 'Close calendar' })
export const SbDatePickerContent = styled(DatePickerContent, ui.content(), { align: 'start', sideOffset: 8, 'aria-label': 'Choose date' })
export const SbDatePickerField = styled(DatePickerField, ui.root())
export const SbDatePickerGrid = styled(DatePickerGrid, cal.grid())
export const SbDatePickerGridBody = styled(DatePickerGridBody, cal.gridBody())
export const SbDatePickerGridHead = styled(DatePickerGridHead, cal.gridHead())
export const SbDatePickerGridRow = styled(DatePickerGridRow, cal.gridRow())
export const SbDatePickerHeadCell = styled(DatePickerHeadCell, cal.headCell())
export const SbDatePickerHeader = styled(DatePickerHeader, cal.header())
export const SbDatePickerHeading = styled(DatePickerHeading, cal.heading())
export const SbDatePickerInput = styled(DatePickerInput, ui.input())
export const SbDatePickerNext = styled(DatePickerNext, cal.nav(), { 'aria-label': 'Next month' })
export const SbDatePickerPrev = styled(DatePickerPrev, cal.nav(), { 'aria-label': 'Previous month' })
export const SbDatePickerTrigger = styled(DatePickerTrigger, ui.trigger(), { 'aria-label': 'Open calendar' })
