import { TimeRangeFieldRoot, TimeRangeFieldInput } from 'reka-ui'
import { timeRangeField } from '../../../theme/time-range-field'
import { styled } from '../styled'
export { TimeRangeFieldRoot as SbTimeRangeFieldRoot }
export const SbTimeRangeFieldInput = styled(TimeRangeFieldInput, timeRangeField().input())
