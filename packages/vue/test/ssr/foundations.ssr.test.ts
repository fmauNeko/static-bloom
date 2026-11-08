import { expect, test } from 'vitest'
import { createSSRApp, defineComponent, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { useId } from 'reka-ui'
import { SbFlavorSelect, SbProvider, useFlavor } from '../../src'

const IdProbe = defineComponent({
  setup() {
    const id = useId()
    return () => h('output', id)
  },
})

function createPage() {
  return createSSRApp(
    defineComponent({
      setup() {
        const { resolvedFlavor, isDark } = useFlavor()
        return () =>
          h(SbProvider, { flavor: 'blackout', accent: 'ion' }, () => [
            h('p', `${resolvedFlavor.value}:${isDark.value ? 'dark' : 'light'}`),
            h(SbFlavorSelect, { showLabels: true }),
            h(IdProbe),
            h(IdProbe),
          ])
      },
    }),
  )
}

test('runs in a bare node environment without window or document', () => {
  expect(typeof window).toBe('undefined')
  expect(typeof document).toBe('undefined')
})

test('SbProvider + SbFlavorSelect render to a string on the server', async () => {
  const html = await renderToString(createPage())
  expect(html).toContain('data-flavor="blackout"')
  expect(html).toContain('data-theme="dark"')
  expect(html).toContain('data-accent="ion"')
  expect(html).toContain('<p>midnight:dark</p>')
  expect(html).toContain('role="group"')
  expect(html.match(/aria-pressed="(true|false)"/g)).toHaveLength(5)
  expect(html).toContain('Daybreak')
  expect(html).not.toContain('<select')
})

test('ids are deterministic across renders and distinct within one render', async () => {
  const first = await renderToString(createPage())
  const second = await renderToString(createPage())
  const ids = (html: string) =>
    [...html.matchAll(/<output>([^<]+)<\/output>/g)].map((match) => match[1])
  expect(ids(first)).toHaveLength(2)
  expect(new Set(ids(first)).size).toBe(2)
  expect(ids(first)).toEqual(ids(second))
  expect(ids(first)[0]).toMatch(/^reka-v-/)
})
