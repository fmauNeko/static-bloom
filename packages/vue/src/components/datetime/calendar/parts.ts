import {
  CalendarRoot,
  CalendarHeader,
  CalendarHeading,
  CalendarPrev,
  CalendarNext,
  CalendarGrid,
  CalendarGridHead,
  CalendarGridBody,
  CalendarGridRow,
  CalendarHeadCell,
  CalendarCellTrigger,
} from 'reka-ui'
import { calendar } from '../../../theme/calendar'
import { styled, type StyledPart } from '../styled'

const ui = calendar()
export { CalendarRoot as SbCalendarRoot }
export const SbCalendarHeader: StyledPart<typeof CalendarHeader> = styled(
  CalendarHeader,
  ui.header(),
)
export const SbCalendarHeading: StyledPart<typeof CalendarHeading> = styled(
  CalendarHeading,
  ui.heading(),
)
export const SbCalendarPrev: StyledPart<typeof CalendarPrev> = styled(CalendarPrev, ui.nav(), {
  'aria-label': 'Previous month',
})
export const SbCalendarNext: StyledPart<typeof CalendarNext> = styled(CalendarNext, ui.nav(), {
  'aria-label': 'Next month',
})
export const SbCalendarGrid: StyledPart<typeof CalendarGrid> = styled(CalendarGrid, ui.grid())
export const SbCalendarGridHead: StyledPart<typeof CalendarGridHead> = styled(
  CalendarGridHead,
  ui.gridHead(),
)
export const SbCalendarGridBody: StyledPart<typeof CalendarGridBody> = styled(
  CalendarGridBody,
  ui.gridBody(),
)
export const SbCalendarGridRow: StyledPart<typeof CalendarGridRow> = styled(
  CalendarGridRow,
  ui.gridRow(),
)
export const SbCalendarHeadCell: StyledPart<typeof CalendarHeadCell> = styled(
  CalendarHeadCell,
  ui.headCell(),
)
export { default as SbCalendarCell } from './SbCalendarCell.vue'
export const SbCalendarCellTrigger: StyledPart<typeof CalendarCellTrigger> = styled(
  CalendarCellTrigger,
  ui.cellTrigger(),
)
