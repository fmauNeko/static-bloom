import type { ComputedRef, InjectionKey } from 'vue'
import type { AvatarVariants } from '../../../theme/avatar'

export const AVATAR_GROUP_SIZE: InjectionKey<ComputedRef<AvatarVariants['size']>> =
  Symbol('SbAvatarGroupSize')
