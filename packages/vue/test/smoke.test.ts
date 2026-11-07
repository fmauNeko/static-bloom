import { expect, test } from 'vitest'
import { render } from 'vitest-browser-vue'
import { SbProvider } from '../src'

test('SbProvider renders its default slot visibly', async () => {
  const screen = await render(SbProvider, { slots: { default: 'Static Bloom provider smoke' } })
  await expect.element(screen.getByText('Static Bloom provider smoke')).toBeVisible()
})
