import { tv } from '../utils'
import { calendar } from './calendar'

export const rangeCalendar = tv({
  extend: calendar,
  slots: {
    cellTrigger:
      'data-selected:rounded-none data-selected:bg-primary/15 data-selected:text-fg data-selected:shadow-none data-highlighted:bg-primary/15 data-selection-start:rounded-s-sm data-selection-start:bg-primary data-selection-start:text-on-primary data-selection-start:glow-sm data-selection-end:rounded-e-sm data-selection-end:bg-primary data-selection-end:text-on-primary data-selection-end:glow-sm',
  },
})
