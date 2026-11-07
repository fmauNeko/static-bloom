import { extendTailwindMerge, twJoin } from 'tailwind-merge'
import type {
  ClassNameValue,
  ConfigExtension,
  DefaultClassGroupIds,
  DefaultThemeGroupIds,
} from 'tailwind-merge'

export const twMergeConfig = { extend: {} } satisfies ConfigExtension<
  DefaultClassGroupIds,
  DefaultThemeGroupIds
>
const merge = extendTailwindMerge(twMergeConfig)
export function cn(...classes: ClassNameValue[]): string {
  return merge(twJoin(classes))
}
