import { extendTailwindMerge, fromTheme } from 'tailwind-merge'
import type { ConfigExtension, DefaultClassGroupIds, DefaultThemeGroupIds } from 'tailwind-merge'
import { motifUtilities } from './motifs.js'

export type StaticBloomClassGroupIds = 'sb-glow-color' | 'sb-glass' | 'sb-text-bloom'
export type ClassDictionary = { readonly [className: string]: unknown }
export type ClassValue =
  string | number | bigint | boolean | null | undefined | ClassDictionary | readonly ClassValue[]
export type TwMergeConfig = ConfigExtension<
  DefaultClassGroupIds | StaticBloomClassGroupIds,
  DefaultThemeGroupIds
>

export const twMergeConfig: TwMergeConfig = {
  override: {
    classGroups: { position: ['absolute', 'relative', 'fixed', 'sticky'] },
  },
  extend: {
    theme: {
      font: ['display', 'sans', 'mono'],
      radius: ['xs', 'sm', 'md', 'lg', 'xl', '2xl'],
      shadow: ['sm', 'md', 'lg', 'overlay'],
      animate: [
        'flicker',
        'scan',
        'pulse-glow',
        'glitch',
        'shimmer',
        'fade-in',
        'fade-out',
        'zoom-in',
        'zoom-out',
        'slide-in-from-top',
        'slide-in-from-bottom',
        'slide-in-from-left',
        'slide-in-from-right',
        'slide-out-to-top',
        'slide-out-to-bottom',
        'slide-out-to-left',
        'slide-out-to-right',
        'collapsible-down',
        'collapsible-up',
        'accordion-down',
        'accordion-up',
      ],
    },
    classGroups: {
      shadow: ['glow', 'glow-sm', 'glow-lg', ...motifUtilities.shadow],
      'text-shadow': ['text-glow'],
      'sb-glow-color': [{ glow: [fromTheme('color')], 'text-glow': [fromTheme('color')] }],
      'bg-image': ['static', 'scanlines', 'bg-bloom', ...motifUtilities.image],
      'sb-glass': ['glass'],
      'sb-text-bloom': ['text-bloom'],
    },
    conflictingClassGroups: { 'sb-glass': ['bg-color', 'backdrop-blur'] },
  },
}

const merge = extendTailwindMerge(twMergeConfig)

function join(input: ClassValue): string {
  if (!input) return ''
  if (typeof input === 'string' || typeof input === 'number' || typeof input === 'bigint') {
    return String(input)
  }
  if (typeof input === 'boolean') return ''
  if (Array.isArray(input)) return input.map(join).filter(Boolean).join(' ')
  return Object.entries(input)
    .filter(([, enabled]) => Boolean(enabled))
    .map(([name]) => name)
    .join(' ')
}

export function cn(...inputs: readonly ClassValue[]): string {
  return merge(inputs.map(join))
}
