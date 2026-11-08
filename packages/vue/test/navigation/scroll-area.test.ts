import { defineComponent, h } from 'vue'
import { expect, test } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import {
  SbScrollArea,
  SbScrollAreaViewport,
  SbScrollAreaScrollbar,
  SbScrollAreaThumb,
  SbScrollAreaCorner,
} from '../../src/components/navigation'
import { renderWithProvider, expectNoAxeViolations } from '../helpers'
const Fixture = defineComponent({
  setup: () => () =>
    h(SbScrollArea, { type: 'always', class: 'h-32 w-64' }, () => [
      h(SbScrollAreaViewport, { role: 'region', 'aria-label': 'Job feed' }, () =>
        h('div', { class: 'h-96' }, 'Available jobs'),
      ),
      h(SbScrollAreaScrollbar, {}, () => h(SbScrollAreaThumb)),
      h(SbScrollAreaCorner),
    ]),
})
test('scroll viewport is keyboard focusable', async () => {
  await renderWithProvider(Fixture)
  await userEvent.tab()
  await expect.element(page.getByRole('region', { name: 'Job feed' })).toHaveFocus()
})
test('scroll area has no axe violations', async () => {
  const screen = await renderWithProvider(Fixture)
  await expectNoAxeViolations(screen.container)
})
