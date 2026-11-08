import { expect, test } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import { expectNoAxeViolations, renderWithProvider } from '../helpers'
import ToastFixture from './fixtures/ToastFixture.vue'
import { animationsSettled, box, portalledPopupAxe } from './utils'

const region = () => page.getByRole('region', { name: /Notifications/ })
const button = (name: string) => page.getByRole('button', { name, exact: true })

test('toast() queues a notification with title and description inside the Notifications region', async () => {
  await renderWithProvider(ToastFixture)
  await userEvent.click(button('Save loadout'))
  const toast = region().getByRole('listitem')
  await expect.poll(() => toast.element().textContent).toMatch(/Loadout saved/)
  await expect.poll(() => toast.element().textContent).toMatch(/Stored in slot 3\./)
})

test('queued toasts stack and dismiss(id) closes only that toast', async () => {
  await renderWithProvider(ToastFixture)
  await userEvent.click(button('Save loadout'))
  await userEvent.click(button('Restock'))
  await expect.poll(() => region().getByRole('listitem').elements().length).toBe(2)
  await userEvent.click(button('Dismiss first'))
  await expect.element(region().getByText('Loadout saved')).not.toBeInTheDocument()
  await expect.element(region().getByText('Ammo restocked')).toBeVisible()
  await expect.element(page.getByTestId('open-count')).toHaveTextContent('1')
})

test('dismiss() without an id closes every toast', async () => {
  await renderWithProvider(ToastFixture)
  await userEvent.click(button('Save loadout'))
  await userEvent.click(button('Disconnect'))
  await expect.poll(() => region().getByRole('listitem').elements().length).toBe(2)
  await userEvent.click(button('Dismiss all'))
  await expect.poll(() => region().getByRole('listitem').elements().length).toBe(0)
  await expect.element(page.getByTestId('open-count')).toHaveTextContent('0')
})

test('the action button runs its callback and closes the toast', async () => {
  await renderWithProvider(ToastFixture)
  await userEvent.click(button('Sell'))
  await userEvent.click(region().getByRole('button', { name: 'Undo' }))
  await expect.element(page.getByTestId('undo-count')).toHaveTextContent('1')
  await expect.element(region().getByText('Item sold')).not.toBeInTheDocument()
})

test('every toast has a labelled close button that dismisses it', async () => {
  await renderWithProvider(ToastFixture)
  await userEvent.click(button('Save loadout'))
  await userEvent.click(region().getByRole('button', { name: 'Dismiss notification' }))
  await expect.element(region().getByText('Loadout saved')).not.toBeInTheDocument()
})

test('a new toast is announced through a polite live region', async () => {
  await renderWithProvider(ToastFixture)
  await userEvent.click(button('Save loadout'))
  const announcement = {
    element: () =>
      document.querySelectorAll('[role=alert]')[0] ?? expect.unreachable('no live region yet'),
  }
  await expect.poll(() => announcement.element().textContent).toMatch(/Loadout saved/)
  await expect.poll(() => announcement.element().textContent).toMatch(/Stored in slot 3\./)
  await expect.poll(() => announcement.element().getAttribute('aria-live')).toBe('polite')
})

test('a danger toast is announced assertively', async () => {
  await renderWithProvider(ToastFixture)
  await userEvent.click(button('Disconnect'))
  const announcement = {
    element: () =>
      document.querySelectorAll('[role=alert]')[0] ?? expect.unreachable('no live region yet'),
  }
  await expect.poll(() => announcement.element().textContent).toMatch(/Connection lost/)
  await expect
    .poll(() => announcement.element().textContent)
    .toMatch(/Reconnecting to the server\./)
  await expect.poll(() => announcement.element().getAttribute('aria-live')).toBe('assertive')
})

test('a toast closes by itself once its duration has elapsed', async () => {
  await renderWithProvider(ToastFixture)
  await userEvent.click(button('Ping'))
  await expect.element(region().getByText('Quick ping')).toBeVisible()
  await expect.element(region().getByText('Quick ping')).not.toBeInTheDocument()
})

test.each([
  ['top-left', (toast: ReturnType<typeof box>) => toast.top === 16 && toast.left === 16],
  ['bottom-right', (toast: ReturnType<typeof box>) => toast.bottom === 884 && toast.right === 1264],
  [
    'bottom-center',
    (toast: ReturnType<typeof box>) =>
      toast.bottom === 884 && Math.abs(toast.left + toast.width / 2 - 640) <= 1,
  ],
] as const)(
  'position %s anchors toasts to that part of the viewport',
  async (position, isAnchored) => {
    await page.viewport(1280, 900)
    await renderWithProvider(ToastFixture, { props: { position } })
    await userEvent.click(button('Save loadout'))
    const toast = region().getByRole('listitem')
    await expect.element(toast).toBeVisible()
    await expect.poll(() => isAnchored(box(toast.element()))).toBe(true)
  },
)

test('open toasts have no axe violations', async () => {
  await renderWithProvider(ToastFixture)
  await userEvent.click(button('Save loadout'))
  await userEvent.click(button('Sell'))
  await expect.poll(() => region().getByRole('listitem').elements().length).toBe(2)
  await animationsSettled()
  await expectNoAxeViolations(document.body, portalledPopupAxe)
})
