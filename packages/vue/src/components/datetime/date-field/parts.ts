import { DateFieldRoot, DateFieldInput } from 'reka-ui'
import { dateField } from '../../../theme/date-field'
import { styled } from '../styled'
export { DateFieldRoot as SbDateFieldRoot }
export const SbDateFieldInput = styled(DateFieldInput, dateField().input())
