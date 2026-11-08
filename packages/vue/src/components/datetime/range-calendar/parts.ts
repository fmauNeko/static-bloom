import {
  RangeCalendarRoot,
  RangeCalendarHeader,
  RangeCalendarHeading,
  RangeCalendarPrev,
  RangeCalendarNext,
  RangeCalendarGrid,
  RangeCalendarGridHead,
  RangeCalendarGridBody,
  RangeCalendarGridRow,
  RangeCalendarHeadCell,
  RangeCalendarCellTrigger,
} from 'reka-ui'
import { rangeCalendar } from '../../../theme/range-calendar'
import { styled, type StyledPart } from '../styled'

const ui = rangeCalendar()
export { RangeCalendarRoot as SbRangeCalendarRoot }
export const SbRangeCalendarHeader: StyledPart<typeof RangeCalendarHeader> = styled(
  RangeCalendarHeader,
  ui.header(),
)
export const SbRangeCalendarHeading: StyledPart<typeof RangeCalendarHeading> = styled(
  RangeCalendarHeading,
  ui.heading(),
)
export const SbRangeCalendarPrev: StyledPart<typeof RangeCalendarPrev> = styled(
  RangeCalendarPrev,
  ui.nav(),
  { 'aria-label': 'Previous month' },
)
export const SbRangeCalendarNext: StyledPart<typeof RangeCalendarNext> = styled(
  RangeCalendarNext,
  ui.nav(),
  { 'aria-label': 'Next month' },
)
export const SbRangeCalendarGrid: StyledPart<typeof RangeCalendarGrid> = styled(
  RangeCalendarGrid,
  ui.grid(),
)
export const SbRangeCalendarGridHead: StyledPart<typeof RangeCalendarGridHead> = styled(
  RangeCalendarGridHead,
  ui.gridHead(),
)
export const SbRangeCalendarGridBody: StyledPart<typeof RangeCalendarGridBody> = styled(
  RangeCalendarGridBody,
  ui.gridBody(),
)
export const SbRangeCalendarGridRow: StyledPart<typeof RangeCalendarGridRow> = styled(
  RangeCalendarGridRow,
  ui.gridRow(),
)
export const SbRangeCalendarHeadCell: StyledPart<typeof RangeCalendarHeadCell> = styled(
  RangeCalendarHeadCell,
  ui.headCell(),
)
export { default as SbRangeCalendarCell } from './SbRangeCalendarCell.vue'
export const SbRangeCalendarCellTrigger: StyledPart<typeof RangeCalendarCellTrigger> = styled(
  RangeCalendarCellTrigger,
  ui.cellTrigger(),
)
