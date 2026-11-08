import { expect, test, vi } from 'vitest'
import { userEvent } from 'vitest/browser'
import { defineComponent, h } from 'vue'
import { SbAlert, SbAlertDescription, SbAlertTitle } from '../../src/components/actions'
import { expectNoAxeViolations, renderWithProvider } from '../helpers'

function harness(props: Record<string, unknown>) {
  return defineComponent({
    setup: () => () =>
      h(
        'div',
        { class: 'bg-canvas p-2' },
        h(SbAlert, props, () => [
          h(SbAlertTitle, null, () => 'Heads up'),
          h(SbAlertDescription, null, () => 'Something happened'),
        ]),
      ),
  })
}

test('SbAlert uses the alert role for danger and status for info, with an icon per intent', async () => {
  const danger = await renderWithProvider(harness({ intent: 'danger' }))
  await expect.element(danger.getByRole('alert')).toBeVisible()
  expect(danger.container.querySelector('svg')).not.toBeNull()
  await expectNoAxeViolations(danger.container)
  danger.unmount()
  const info = await renderWithProvider(harness({ intent: 'info', variant: 'outline' }))
  await expect.element(info.getByRole('status')).toBeVisible()
  await expectNoAxeViolations(info.container)
})

test('SbAlert renders solid and soft variants for every tone without violations', async () => {
  const Harness = defineComponent({
    setup: () => () =>
      h(
        'div',
        (['success', 'warning', 'neutral'] as const).flatMap((intent) =>
          (['soft', 'solid'] as const).map((variant) =>
            h(SbAlert, { intent, variant }, () => `${intent}-${variant}`),
          ),
        ),
      ),
  })
  const screen = await renderWithProvider(Harness)
  expect(screen.container.querySelectorAll('[data-slot=alert]')).toHaveLength(6)
  await expectNoAxeViolations(screen.container)
})

test('SbAlert dismiss button has an accessible name and emits dismiss', async () => {
  const onDismiss = vi.fn()
  const screen = await renderWithProvider(SbAlert, {
    props: { dismissible: true, dismissLabel: 'Close alert', onDismiss },
    slots: { default: 'Saved' },
  })
  await userEvent.click(screen.getByRole('button', { name: 'Close alert' }))
  expect(onDismiss).toHaveBeenCalledTimes(1)
})
