import type { InjectionKey, Ref } from 'vue'
import type { NumberFieldVariants } from '../../../theme/number-field'
export const numberFieldSizeKey: InjectionKey<Readonly<Ref<NumberFieldVariants['size']>>> =
  Symbol('numberFieldSize')
