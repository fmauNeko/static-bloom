import { tv } from '../utils'
import { rangeCalendar } from './range-calendar'
export const monthRangePicker = tv({ extend: rangeCalendar, slots: { cellTrigger: 'h-10 w-16' } })
