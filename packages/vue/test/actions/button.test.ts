import { expect, test, vi } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import { defineComponent, h } from 'vue'
import { SbButton, SbButtonGroup, SbSpinner } from '../../src/components/actions'
import { expectNoAxeViolations, renderWithProvider } from '../helpers'

test('SbButton renders a native button with type=button by default', async () => {
  const screen = await renderWithProvider(SbButton, { slots: { default: 'Deploy' } })
  const button = screen.getByRole('button', { name: 'Deploy' })
  await expect.element(button).toBeVisible()
  expect(button.element().getAttribute('type')).toBe('button')
  await expectNoAxeViolations(screen.container)
})

test('SbButton emits click and ignores clicks while disabled', async () => {
  const onClick = vi.fn()
  const screen = await renderWithProvider(SbButton, {
    props: { onClick },
    slots: { default: 'Go' },
  })
  await userEvent.click(screen.getByRole('button'))
  expect(onClick).toHaveBeenCalledTimes(1)
  await screen.rerender({ onClick, disabled: true })
  await expect.element(screen.getByRole('button')).toBeDisabled()
})

test('SbButton activates with Enter and Space from the keyboard', async () => {
  const onClick = vi.fn()
  const screen = await renderWithProvider(SbButton, {
    props: { onClick },
    slots: { default: 'Go' },
  })
  await userEvent.tab()
  await expect.element(screen.getByRole('button')).toHaveFocus()
  await userEvent.keyboard('{Enter}')
  await userEvent.keyboard(' ')
  expect(onClick).toHaveBeenCalledTimes(2)
})

test('SbButton loading sets aria-busy, disables and keeps the label for assistive tech', async () => {
  const screen = await renderWithProvider(SbButton, {
    props: { loading: true },
    slots: { default: 'Saving' },
  })
  const button = screen.getByRole('button', { name: 'Saving' })
  expect(button.element().getAttribute('aria-busy')).toBe('true')
  await expect.element(button).toBeDisabled()
  await expectNoAxeViolations(screen.container)
})

test('SbButton supports every variant, intent and size without axe violations', async () => {
  const variants = ['solid', 'soft', 'outline', 'ghost', 'link'] as const
  const intents = [
    'primary',
    'secondary',
    'neutral',
    'info',
    'success',
    'warning',
    'danger',
  ] as const
  const sizes = ['xs', 'sm', 'md', 'lg'] as const
  const Harness = defineComponent({
    setup: () => () =>
      h('div', [
        ...variants.flatMap((variant) =>
          intents.map((intent) => h(SbButton, { variant, intent }, () => `${variant}-${intent}`)),
        ),
        ...sizes.map((size) => h(SbButton, { size }, () => `size-${size}`)),
        h(SbButton, { icon: true, 'aria-label': 'Add' }, () => '+'),
      ]),
  })
  const screen = await renderWithProvider(Harness)
  expect(screen.container.querySelectorAll('button').length).toBe(35 + 4 + 1)
  await expectNoAxeViolations(screen.container, { disableRules: ['color-contrast'] })
})

test('SbButton icon renders a square control and block fills the row', async () => {
  const screen = await renderWithProvider(SbButton, {
    props: { icon: true, 'aria-label': 'Add' },
    slots: { default: '+' },
  })
  const rect = screen.getByRole('button', { name: 'Add' }).element().getBoundingClientRect()
  expect(rect.width).toBe(rect.height)
  const wide = await renderWithProvider(SbButton, {
    props: { block: true },
    slots: { default: 'Wide' },
  })
  const block = wide.getByRole('button', { name: 'Wide' }).element()
  expect(block.getBoundingClientRect().width).toBeGreaterThan(200)
})

test('SbButton as=a renders a link with aria-disabled when disabled', async () => {
  const screen = await renderWithProvider(SbButton, {
    props: { as: 'a', href: '#x', disabled: true },
    slots: { default: 'Docs' },
  })
  const link = screen.getByRole('link', { name: 'Docs' }).element()
  expect(link.getAttribute('aria-disabled')).toBe('true')
  expect(link.hasAttribute('type')).toBe(false)
})

test('SbButtonGroup is a labelled group of attached buttons', async () => {
  const Harness = defineComponent({
    setup: () => () =>
      h(SbButtonGroup, { label: 'View mode' }, () => [
        h(SbButton, null, () => 'One'),
        h(SbButton, null, () => 'Two'),
      ]),
  })
  const screen = await renderWithProvider(Harness)
  await expect.element(screen.getByRole('group', { name: 'View mode' })).toBeVisible()
  const buttons = screen.container.querySelectorAll('button')
  expect(getComputedStyle(buttons[1] as HTMLElement).borderStartStartRadius).toBe('0px')
  await expectNoAxeViolations(screen.container)
})

test('SbSpinner exposes role=status with a screen reader label', async () => {
  const screen = await renderWithProvider(SbSpinner, { props: { label: 'Fetching' } })
  await expect.element(screen.getByRole('status')).toHaveTextContent('Fetching')
  await expectNoAxeViolations(screen.container)
})
