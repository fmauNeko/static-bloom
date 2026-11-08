import { defineComponent, h, ref } from 'vue'
import { expect, test } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import {
  SbCollapsible,
  SbCollapsibleTrigger,
  SbCollapsibleContent,
} from '../../src/components/navigation'
import { renderWithProvider, expectNoAxeViolations } from '../helpers'

const fixture = (disabled = false) =>
  defineComponent({
    setup() {
      const open = ref(false)
      return () =>
        h(
          SbCollapsible,
          {
            disabled,
            open: open.value,
            'onUpdate:open': (value: boolean) => {
              open.value = value
            },
          },
          () => [
            h(SbCollapsibleTrigger, {}, () => 'Intel'),
            h(SbCollapsibleContent, {}, () => 'Access code'),
            h('output', { 'aria-label': 'Open state' }, String(open.value)),
          ],
        )
    },
  })
test('collapsible toggles and updates the controlled open state', async () => {
  await renderWithProvider(fixture())
  await userEvent.click(page.getByRole('button', { name: 'Intel' }))
  await expect.element(page.getByText('Access code')).toBeVisible()
  await expect.element(page.getByRole('status')).toHaveTextContent('true')
})
test('disabled collapsible exposes an inert trigger', async () => {
  await renderWithProvider(fixture(true))
  await expect.element(page.getByRole('button', { name: 'Intel' })).toBeDisabled()
  await expect.element(page.getByRole('status')).toHaveTextContent('false')
})
test('collapsible opens with keyboard and passes axe', async () => {
  const screen = await renderWithProvider(fixture())
  await userEvent.tab()
  await userEvent.keyboard('{Enter}')
  await expect
    .element(page.getByRole('button', { name: 'Intel' }))
    .toHaveAttribute('aria-expanded', 'true')
  await expectNoAxeViolations(screen.container)
})
