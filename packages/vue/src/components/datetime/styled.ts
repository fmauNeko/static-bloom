import { h, type Component, type FunctionalComponent, type HTMLAttributes } from 'vue'
import { cn } from '../../utils'

type PropsOf<C> = C extends new (...args: never[]) => { $props: infer P } ? P : never
type SlotsOf<C> = C extends new (...args: never[]) => {
  $slots: infer S extends Record<string, unknown>
}
  ? S
  : never
export type StyledPart<C extends Component> = FunctionalComponent<
  PropsOf<C> & { class?: HTMLAttributes['class'] },
  {},
  SlotsOf<C>
>

export function styled<C extends Component>(
  primitive: C,
  base: string,
  defaults: Record<string, unknown> = {},
): StyledPart<C> {
  const part: StyledPart<C> = (props, { attrs, slots }) =>
    h(primitive, { ...defaults, ...attrs, ...props, class: cn(base, props.class) }, slots)
  part.inheritAttrs = false
  return part
}
