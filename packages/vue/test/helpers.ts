/**
 * Shared browser-test helpers for every `@static-bloom/vue` component family.
 *
 * Usage (inside `test/<family>/<Component>.test.ts`, Vitest browser project):
 *
 * ```ts
 * import { expect, test } from 'vitest'
 * import { page, userEvent } from 'vitest/browser'
 * import { SbButton } from '../../src/components/actions'
 * import { expectNoAxeViolations, renderWithProvider } from '../helpers'
 *
 * test('SbButton is accessible', async () => {
 *   const screen = await renderWithProvider(SbButton, {
 *     props: { intent: 'primary' },           // forwarded to the component
 *     slots: { default: 'Deploy' },           // forwarded to the component
 *     attrs: { 'data-testid': 'cta' },        // forwarded to the component root
 *     provider: { flavor: 'blackout' },       // optional SbProvider props
 *   })
 *   await expect.element(screen.getByRole('button', { name: 'Deploy' })).toBeVisible()
 *   await userEvent.click(screen.getByRole('button'))
 *   await expectNoAxeViolations(screen.container)
 * })
 * ```
 *
 * - `renderWithProvider` mounts the component inside `SbProvider` (Reka ConfigProvider +
 *   TooltipProvider + ToastProvider), so tooltips, toasts and SSR-safe ids work in tests.
 *   `props`, `attrs` and `slots` go to YOUR component, not to the provider. Listeners can be
 *   passed as props (`props: { 'onUpdate:modelValue': spy }`); `screen.rerender(newProps)` updates
 *   the component's props. The returned object is the `vitest-browser-vue` RenderResult
 *   (locators: `getByRole`, `getByText`, …; `container`, `unmount`).
 * - `expectNoAxeViolations(element, options?)` runs axe-core scoped to `element` and fails with
 *   every violated rule id and its CSS targets. Disable a rule per call only when you have a real
 *   reason (e.g. `{ disableRules: ['color-contrast'] }` for a transparent test background). Never
 *   disable rules globally.
 */
import axe, { type RunOptions } from 'axe-core'
import { type Component, defineComponent, h, useAttrs } from 'vue'
import { type ComponentRenderOptions, render, type RenderResult } from 'vitest-browser-vue'
import SbProvider from '../src/foundations/SbProvider.vue'
import type { SbProviderProps } from '../src/foundations/SbProvider.vue'

type ComponentProps<C> = C extends new (...args: never[]) => { $props: infer P }
  ? NonNullable<P>
  : Record<string, unknown>
/** Slot and global options do not depend on the component type in @vue/test-utils. */
type MountOptions = ComponentRenderOptions<Component, Record<string, unknown>>

export interface RenderWithProviderOptions<C> {
  /** Props forwarded to the rendered component. */
  props?: Partial<ComponentProps<C>> & Record<string, unknown>
  /** Extra attributes (class, data-*, aria-*) forwarded to the rendered component. */
  attrs?: Record<string, unknown>
  /** Slots forwarded to the rendered component. */
  slots?: MountOptions['slots']
  /** Props for the wrapping SbProvider (flavor, accent, dir, locale, tooltip/toast settings). */
  provider?: SbProviderProps
  /** Extra `global` mount options (plugins, stubs, provide…). */
  global?: MountOptions['global']
}

/**
 * Render `component` inside `SbProvider` using vitest-browser-vue.
 * Props and attrs are passed as attributes to a forwarding wrapper, so `rerender()` works.
 */
export async function renderWithProvider<C extends Component>(
  component: C,
  options: RenderWithProviderOptions<C> = {},
): Promise<RenderResult<Record<string, unknown>>> {
  const { props = {}, attrs = {}, slots, provider = {}, global } = options
  const Wrapper = defineComponent({
    name: 'RenderWithProviderWrapper',
    inheritAttrs: false,
    setup(_, { slots: wrapperSlots }) {
      const forwarded = useAttrs()
      return () => h(SbProvider, provider, () => h(component, { ...forwarded }, wrapperSlots))
    },
  })
  const mountOptions: MountOptions = {
    attrs: { ...attrs, ...props },
    ...(slots ? { slots } : {}),
    ...(global ? { global } : {}),
  }
  return render(Wrapper, mountOptions)
}

export interface AxeOptions {
  /** Rule ids to disable for this call only (e.g. `['color-contrast']`). */
  disableRules?: readonly string[]
  /** Raw axe-core run options merged last. */
  runOptions?: RunOptions
}

/**
 * axe derives contrast from rendered opacity, so a popup still running its enter animation reads as
 * low contrast. Wait for every finite animation in the audited subtree; infinite ones (spinners,
 * shimmer) never settle and are skipped. A cancelled animation rejects with AbortError: that is settled.
 */
async function settleAnimations(element: Element): Promise<void> {
  const finite = element
    .getAnimations({ subtree: true })
    .filter((animation) =>
      Number.isFinite(animation.effect?.getComputedTiming().endTime ?? Number.POSITIVE_INFINITY),
    )
  await Promise.all(
    finite.map((animation) =>
      animation.finished.then(
        () => undefined,
        (error: unknown) => {
          if (!(error instanceof DOMException && error.name === 'AbortError')) throw error
        },
      ),
    ),
  )
}

/** Run axe-core on `element` once its animations settle and fail listing every violation's rule id and targets. */
export async function expectNoAxeViolations(
  element: Element,
  options: AxeOptions = {},
): Promise<void> {
  await settleAnimations(element)
  const rules: Record<string, { enabled: boolean }> = {}
  for (const id of options.disableRules ?? []) rules[id] = { enabled: false }
  const results = await axe.run(element, { rules, ...options.runOptions })
  const report = results.violations.map((violation) => {
    const targets = violation.nodes.map((node) => node.target.join(' ')).join(', ')
    return `${violation.id} (${violation.impact ?? 'n/a'}): ${violation.help} -> ${targets}`
  })
  if (report.length > 0) {
    throw new Error(`axe found ${report.length} violation(s):\n${report.join('\n')}`)
  }
}
