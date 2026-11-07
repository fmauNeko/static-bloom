import { expect, test } from 'vitest'
import { render } from 'vitest-browser-vue'
import { defineComponent, h } from 'vue'
import { TooltipContent, TooltipRoot, TooltipTrigger, useId } from 'reka-ui'
import SbProvider from '../../src/foundations/SbProvider.vue'

test('renders only the slot content when no flavor or accent is given', async () => {
  const screen = await render(SbProvider, { slots: { default: '<p>bare</p>' } })
  expect(screen.container.children).toHaveLength(1)
  expect(screen.container.firstElementChild?.tagName).toBe('P')
})

test('scopes data-flavor, data-theme and data-accent on a wrapper when given', async () => {
  const screen = await render(SbProvider, {
    props: { flavor: 'daybreak', accent: 'ion' },
    slots: { default: '<p>scoped</p>' },
  })
  const wrapper = screen.container.firstElementChild
  expect(wrapper?.getAttribute('data-flavor')).toBe('daybreak')
  expect(wrapper?.getAttribute('data-theme')).toBe('light')
  expect(wrapper?.getAttribute('data-accent')).toBe('ion')
  expect(wrapper?.querySelector('p')?.textContent).toBe('scoped')
  expect(document.documentElement.dataset['flavor']).toBeUndefined()
})

test('accent alone wraps without forcing a flavor', async () => {
  const screen = await render(SbProvider, { props: { accent: 'acid' }, slots: { default: 'x' } })
  const wrapper = screen.container.firstElementChild
  expect(wrapper?.getAttribute('data-accent')).toBe('acid')
  expect(wrapper?.hasAttribute('data-flavor')).toBe(false)
  expect(wrapper?.hasAttribute('data-theme')).toBe(false)
})

test('forwards dir and provides Vue useId through Reka ConfigProvider', async () => {
  const Probe = defineComponent({
    setup() {
      const id = useId()
      return () => h('output', { dir: undefined }, id)
    },
  })
  const screen = await render(SbProvider, {
    props: { dir: 'rtl', flavor: 'dusk' },
    slots: { default: () => h(Probe) },
  })
  const wrapper = screen.container.firstElementChild
  expect(wrapper?.getAttribute('dir')).toBe('rtl')
  expect(screen.container.querySelector('output')?.textContent).toMatch(/^reka-v-/)
})

test('provides a TooltipProvider so tooltips open without one in user code', async () => {
  const Demo = defineComponent({
    setup() {
      return () =>
        h(TooltipRoot, { defaultOpen: true }, () => [
          h(TooltipTrigger, null, () => 'trigger'),
          h(TooltipContent, null, () => 'tip body'),
        ])
    },
  })
  const screen = await render(SbProvider, {
    props: { tooltipDelay: 0 },
    slots: { default: () => h(Demo) },
  })
  await expect.element(screen.getByRole('tooltip')).toBeInTheDocument()
})
