import { tv } from '../utils'
import { calendar } from './calendar'
export const yearPicker = tv({ extend: calendar, slots: { cellTrigger: 'h-10 w-16' } })
