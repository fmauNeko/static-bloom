import { expect, test } from 'vitest'
import { render } from 'vitest-browser-vue'
import { h } from 'vue'
import '@static-bloom/css/base.css'

// test/setup.ts loads Tailwind with its preflight and @static-bloom/tailwind; the import above adds
// the base styles of @static-bloom/css, as a page that loads its full bundle next to Tailwind does.

function computedIn(scope: Element, property: string, value: string): string {
  const probe = scope.appendChild(document.createElement('span'))
  probe.style.setProperty(property, value)
  const computed = getComputedStyle(probe).getPropertyValue(property)
  probe.remove()
  return computed
}

const px = (element: Element) => Number.parseFloat(getComputedStyle(element).fontSize)

async function renderTree(...children: ReturnType<typeof h>[]) {
  const screen = await render({ render: () => h('main', children) })
  const get = (text: string) => screen.getByText(text, { exact: true }).element()
  return { get, main: screen.container.querySelector('main')! }
}

test('bare headings take their defaults over Tailwind preflight, and role classes still win', async () => {
  const { get, main } = await renderTree(
    h('h1', 'Page title'),
    h('h3', 'Section title'),
    h('h1', { class: 'sb-h3' }, 'Restyled title'),
  )
  expect(getComputedStyle(get('Page title')).fontSize).toBe(computedIn(main, 'font-size', '2.5rem'))
  expect(getComputedStyle(get('Page title')).fontWeight).toBe('650')
  expect(getComputedStyle(get('Section title')).fontSize).toBe(
    computedIn(main, 'font-size', '1.5rem'),
  )
  expect(getComputedStyle(get('Restyled title')).fontSize).toBe(
    computedIn(main, 'font-size', '1.5rem'),
  )
})

test('bare links, bold, small and code text keep their defaults over Tailwind preflight', async () => {
  const { get, main } = await renderTree(
    h('p', [
      h('a', { href: '#top' }, 'A link'),
      ' ',
      h('strong', 'Bold'),
      ' ',
      h('small', 'Fine print'),
      ' ',
      h('code', 'npm i'),
    ]),
  )
  const link = getComputedStyle(get('A link'))
  expect(link.color).toBe(computedIn(main, 'color', 'var(--sb-link)'))
  expect(link.textDecorationLine).toBe('underline')
  expect(getComputedStyle(get('Bold')).fontWeight).toBe('650')
  expect(getComputedStyle(get('Fine print')).fontSize).toBe(
    computedIn(main, 'font-size', 'var(--sb-text-sm)'),
  )
  expect(px(get('npm i'))).toBeCloseTo(0.9 * px(get('npm i').parentElement!))
})
