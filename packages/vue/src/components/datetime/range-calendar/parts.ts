import { RangeCalendarRoot, RangeCalendarHeader, RangeCalendarHeading, RangeCalendarPrev, RangeCalendarNext, RangeCalendarGrid, RangeCalendarGridHead, RangeCalendarGridBody, RangeCalendarGridRow, RangeCalendarHeadCell, RangeCalendarCellTrigger } from 'reka-ui'
import { rangeCalendar } from '../../../theme/range-calendar'
import { styled } from '../styled'

const ui = rangeCalendar()
export { RangeCalendarRoot as SbRangeCalendarRoot }
export const SbRangeCalendarHeader = styled(RangeCalendarHeader, ui.header())
export const SbRangeCalendarHeading = styled(RangeCalendarHeading, ui.heading())
export const SbRangeCalendarPrev = styled(RangeCalendarPrev, ui.nav(), { 'aria-label': 'Previous month' })
export const SbRangeCalendarNext = styled(RangeCalendarNext, ui.nav(), { 'aria-label': 'Next month' })
export const SbRangeCalendarGrid = styled(RangeCalendarGrid, ui.grid())
export const SbRangeCalendarGridHead = styled(RangeCalendarGridHead, ui.gridHead())
export const SbRangeCalendarGridBody = styled(RangeCalendarGridBody, ui.gridBody())
export const SbRangeCalendarGridRow = styled(RangeCalendarGridRow, ui.gridRow())
export const SbRangeCalendarHeadCell = styled(RangeCalendarHeadCell, ui.headCell())
export { default as SbRangeCalendarCell } from './SbRangeCalendarCell.vue'
export const SbRangeCalendarCellTrigger = styled(RangeCalendarCellTrigger, ui.cellTrigger())
