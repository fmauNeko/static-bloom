import { DateRangePickerRoot, DateRangePickerAnchor, DateRangePickerArrow, DateRangePickerCalendar, DateRangePickerCellTrigger, DateRangePickerClose, DateRangePickerContent, DateRangePickerField, DateRangePickerGrid, DateRangePickerGridBody, DateRangePickerGridHead, DateRangePickerGridRow, DateRangePickerHeadCell, DateRangePickerHeader, DateRangePickerHeading, DateRangePickerInput, DateRangePickerNext, DateRangePickerPrev, DateRangePickerTrigger } from 'reka-ui'
import { rangeCalendar } from '../../../theme/range-calendar'
import { dateRangePicker } from '../../../theme/date-range-picker'
import { styled } from '../styled'
const cal = rangeCalendar()
const ui = dateRangePicker()
export { DateRangePickerRoot as SbDateRangePickerRoot, DateRangePickerAnchor as SbDateRangePickerAnchor }
export const SbDateRangePickerArrow = styled(DateRangePickerArrow, ui.arrow())
export const SbDateRangePickerCalendar = styled(DateRangePickerCalendar, cal.root())
export { default as SbDateRangePickerCell } from '../range-calendar/SbRangeCalendarCell.vue'
export const SbDateRangePickerCellTrigger = styled(DateRangePickerCellTrigger, cal.cellTrigger())
export const SbDateRangePickerClose = styled(DateRangePickerClose, cal.nav(), { 'aria-label': 'Close calendar' })
export const SbDateRangePickerContent = styled(DateRangePickerContent, ui.content(), { align: 'start', sideOffset: 8, 'aria-label': 'Choose dates' })
export const SbDateRangePickerField = styled(DateRangePickerField, ui.root())
export const SbDateRangePickerGrid = styled(DateRangePickerGrid, cal.grid())
export const SbDateRangePickerGridBody = styled(DateRangePickerGridBody, cal.gridBody())
export const SbDateRangePickerGridHead = styled(DateRangePickerGridHead, cal.gridHead())
export const SbDateRangePickerGridRow = styled(DateRangePickerGridRow, cal.gridRow())
export const SbDateRangePickerHeadCell = styled(DateRangePickerHeadCell, cal.headCell())
export const SbDateRangePickerHeader = styled(DateRangePickerHeader, cal.header())
export const SbDateRangePickerHeading = styled(DateRangePickerHeading, cal.heading())
export const SbDateRangePickerInput = styled(DateRangePickerInput, ui.input())
export const SbDateRangePickerNext = styled(DateRangePickerNext, cal.nav(), { 'aria-label': 'Next month' })
export const SbDateRangePickerPrev = styled(DateRangePickerPrev, cal.nav(), { 'aria-label': 'Previous month' })
export const SbDateRangePickerTrigger = styled(DateRangePickerTrigger, ui.trigger(), { 'aria-label': 'Open calendar' })
