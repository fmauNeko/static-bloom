import type { ComputedRef, InjectionKey } from 'vue'
import type { ToggleVariants } from '../../../theme/toggle'

export interface ToggleGroupStyle {
  readonly variant: ComputedRef<ToggleVariants['variant']>
  readonly size: ComputedRef<ToggleVariants['size']>
}

export const TOGGLE_GROUP_STYLE: InjectionKey<ToggleGroupStyle> = Symbol('sb-toggle-group-style')
