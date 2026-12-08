import { expect, test } from 'vitest'
import { render } from 'vitest-browser-vue'
import { h } from 'vue'
import '@static-bloom/css/components.css'

test('an inactive data-tooltip takes no room, so a long one cannot widen the page', async () => {
  const screen = await render({
    render: () =>
      h(
        'button',
        {
          'data-tooltip': 'A long tooltip that would hang past the right edge of the viewport',
          style: 'position: absolute; inset-inline-end: 0',
        },
        'Edge',
      ),
  })
  const button = screen.container.querySelector('button')!
  expect(getComputedStyle(button, '::after').display).toBe('none')
  expect(document.documentElement.scrollWidth).toBe(document.documentElement.clientWidth)
})
