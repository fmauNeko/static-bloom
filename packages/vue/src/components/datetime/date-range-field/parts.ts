import { DateRangeFieldRoot, DateRangeFieldInput } from 'reka-ui'
import { dateRangeField } from '../../../theme/date-range-field'
import { styled } from '../styled'
export { DateRangeFieldRoot as SbDateRangeFieldRoot }
export const SbDateRangeFieldInput = styled(DateRangeFieldInput, dateRangeField().input())
