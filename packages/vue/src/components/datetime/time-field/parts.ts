import { TimeFieldRoot, TimeFieldInput } from 'reka-ui'
import { timeField } from '../../../theme/time-field'
import { styled } from '../styled'
export { TimeFieldRoot as SbTimeFieldRoot }
export const SbTimeFieldInput = styled(TimeFieldInput, timeField().input())
