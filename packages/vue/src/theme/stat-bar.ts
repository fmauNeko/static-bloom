import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils'
import { hudVars } from './hud-panel'

export const statBar = tv({
  slots: {
    root: 'flex min-w-0 items-center gap-2.5 font-mono text-xs leading-none tracking-wide text-fg-muted [--sb-glow-color:var(--_i)]',
    label:
      'inline-flex items-center gap-1 font-medium uppercase tracking-wider text-fg-subtle [&>svg]:size-3.5 [&>svg]:shrink-0 [&>svg]:text-(color:--_i)',
    meter:
      'relative block min-w-12 flex-1 overflow-hidden rounded-xs bg-panel-active/85 text-(color:--_i) [--_segments:var(--sb-segments,10)] [mask-image:repeating-linear-gradient(to_right,currentColor_0,currentColor_calc(100%/var(--_segments)_-_2px),transparent_calc(100%/var(--_segments)_-_2px),transparent_calc(100%/var(--_segments)))]',
    fill: 'absolute inset-y-0 start-0 w-[calc(var(--sb-value,0)*1%)] max-w-full bg-(color:--_i) bg-[linear-gradient(180deg,color-mix(in_oklab,var(--_i)_70%,var(--sb-fg))_0%,var(--_i)_45%,color-mix(in_oklab,var(--_i)_85%,var(--sb-canvas-sunken))_100%)] shadow-[0_0_8px_color-mix(in_oklab,var(--_i)_calc(80%*var(--sb-glow-strength)),transparent)] transition-[width] duration-300 ease-out motion-reduce:transition-none',
    value: 'font-semibold tabular-nums text-fg text-end',
  },
  variants: {
    intent: Object.fromEntries(
      Object.entries(hudVars).map(([key, value]) => [key, { root: value }]),
    ) as { [K in keyof typeof hudVars]: { root: string } },
    size: {
      sm: { meter: 'h-1.5', root: 'text-(length:--sb-text-2xs)' },
      md: { meter: 'h-2' },
      lg: { meter: 'h-3', root: 'text-sm' },
    },
    glow: { true: { value: 'text-(color:--_i) text-glow' }, false: {} },
    critical: { true: { fill: 'animate-pulse', value: 'text-danger text-glow' }, false: {} },
  },
  defaultVariants: { intent: 'primary', size: 'md', glow: false, critical: false },
})

export type StatBarVariants = VariantProps<typeof statBar>
