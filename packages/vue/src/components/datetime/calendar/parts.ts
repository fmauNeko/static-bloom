import { CalendarRoot, CalendarHeader, CalendarHeading, CalendarPrev, CalendarNext, CalendarGrid, CalendarGridHead, CalendarGridBody, CalendarGridRow, CalendarHeadCell, CalendarCellTrigger } from 'reka-ui'
import { calendar } from '../../../theme/calendar'
import { styled } from '../styled'

const ui = calendar()
export { CalendarRoot as SbCalendarRoot }
export const SbCalendarHeader = styled(CalendarHeader, ui.header())
export const SbCalendarHeading = styled(CalendarHeading, ui.heading())
export const SbCalendarPrev = styled(CalendarPrev, ui.nav(), { 'aria-label': 'Previous month' })
export const SbCalendarNext = styled(CalendarNext, ui.nav(), { 'aria-label': 'Next month' })
export const SbCalendarGrid = styled(CalendarGrid, ui.grid())
export const SbCalendarGridHead = styled(CalendarGridHead, ui.gridHead())
export const SbCalendarGridBody = styled(CalendarGridBody, ui.gridBody())
export const SbCalendarGridRow = styled(CalendarGridRow, ui.gridRow())
export const SbCalendarHeadCell = styled(CalendarHeadCell, ui.headCell())
export { default as SbCalendarCell } from './SbCalendarCell.vue'
export const SbCalendarCellTrigger = styled(CalendarCellTrigger, ui.cellTrigger())
