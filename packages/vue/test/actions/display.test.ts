import { expect, test } from 'vitest'
import { defineComponent, h } from 'vue'
import {
  SbAspectRatio,
  SbAvatar,
  SbAvatarFallback,
  SbBadge,
  SbCard,
  SbCardContent,
  SbCardDescription,
  SbCardFooter,
  SbCardHeader,
  SbCardTitle,
  SbKbd,
  SbKeyHint,
  SbLink,
  SbSeparator,
  SbSkeleton,
  SbStatBar,
} from '../../src/components/actions'
import { expectNoAxeViolations, renderWithProvider } from '../helpers'

test('small sizes use the 2xs type step instead of the inherited size', async () => {
  const Harness = defineComponent({
    setup: () => () =>
      h('div', { style: 'font-size: 20px' }, [
        h('span', { 'data-testid': 'step', style: 'font-size: var(--sb-text-2xs)' }, '2xs'),
        h(SbAvatar, { size: 'xs', 'data-testid': 'avatar' }, () =>
          h(SbAvatarFallback, null, () => 'AL'),
        ),
        h(SbBadge, { size: 'sm', 'data-testid': 'badge' }, () => 'Down'),
        h(SbKbd, { size: 'sm', 'data-testid': 'kbd' }, () => 'E'),
        h(SbSeparator, { label: 'Vitals' }),
        h(SbStatBar, { size: 'sm', label: 'HP', value: 50, 'data-testid': 'stat' }),
      ]),
  })
  const screen = await renderWithProvider(Harness)
  const fontSize = (element: Element) => getComputedStyle(element).fontSize
  const step = fontSize(screen.getByTestId('step').element())
  expect(step).not.toBe('20px')
  expect({
    avatar: fontSize(screen.getByTestId('avatar').element()),
    badge: fontSize(screen.getByTestId('badge').element()),
    kbd: fontSize(screen.getByTestId('kbd').element()),
    separator: fontSize(screen.getByText('Vitals').element()),
    stat: fontSize(screen.getByTestId('stat').element()),
  }).toEqual({ avatar: step, badge: step, kbd: step, separator: step, stat: step })
})

test('SbBadge renders intent and accent variants and stays accessible', async () => {
  const Harness = defineComponent({
    setup: () => () =>
      h('div', [
        h(SbBadge, { intent: 'success', dot: true }, () => 'Online'),
        h(SbBadge, { accent: 'orchid', variant: 'outline', size: 'lg' }, () => 'Orchid'),
        h(SbBadge, { variant: 'solid', intent: 'danger', size: 'sm' }, () => 'Down'),
      ]),
  })
  const screen = await renderWithProvider(Harness)
  await expect.element(screen.getByText('Online')).toBeVisible()
  expect(screen.getByText('Orchid').element().className).toContain('--sb-orchid')
  expect(screen.getByText('Online').element().className).toContain('--sb-success')
  await expectNoAxeViolations(screen.container)
})

test('SbKbd and SbKeyHint render each key in a kbd element with a label', async () => {
  const Harness = defineComponent({
    setup: () => () =>
      h('div', [
        h(SbKbd, null, () => 'Esc'),
        h(SbKeyHint, { keys: ['Ctrl', 'K'], label: 'Search' }),
        h(SbKeyHint, { keys: ['Enter'], label: 'Confirm', disabled: true }),
      ]),
  })
  const screen = await renderWithProvider(Harness)
  expect(screen.container.querySelectorAll('kbd')).toHaveLength(4)
  await expect.element(screen.getByText('Search')).toBeVisible()
  expect(screen.getByText('Confirm').element().parentElement?.getAttribute('aria-disabled')).toBe(
    'true',
  )
  await expectNoAxeViolations(screen.container, { disableRules: ['color-contrast'] })
})

test('SbCard composes its parts and reflects the selected state', async () => {
  const Harness = defineComponent({
    setup: () => () =>
      h(SbCard, { variant: 'interactive', selected: true, 'data-testid': 'card' }, () => [
        h(SbCardHeader, null, () => [
          h(SbCardTitle, { as: 'h2' }, () => 'Reactor'),
          h(SbCardDescription, null, () => 'Core status'),
        ]),
        h(SbCardContent, null, () => 'Stable'),
        h(SbCardFooter, null, () => 'Updated now'),
      ]),
  })
  const screen = await renderWithProvider(Harness)
  const card = screen.getByTestId('card').element()
  expect(card.hasAttribute('data-selected')).toBe(true)
  await expect.element(screen.getByRole('heading', { name: 'Reactor', level: 2 })).toBeVisible()
  await expect.element(screen.getByText('Updated now')).toBeVisible()
  await expectNoAxeViolations(screen.container)
})

test('SbSeparator is decorative by default and exposes orientation and label', async () => {
  const Harness = defineComponent({
    setup: () => () =>
      h('div', [
        h(SbSeparator, { decorative: true, 'data-testid': 'plain' }),
        h(SbSeparator, { label: 'Section', neon: true, 'data-testid': 'labelled' }),
        h(SbSeparator, { orientation: 'vertical', decorative: false, 'data-testid': 'vertical' }),
      ]),
  })
  const screen = await renderWithProvider(Harness)
  expect(screen.getByTestId('plain').element().getAttribute('role')).toBe('none')
  await expect.element(screen.getByText('Section')).toBeVisible()
  const vertical = screen.getByTestId('vertical').element()
  expect(vertical.getAttribute('role')).toBe('separator')
  expect(vertical.getAttribute('aria-orientation')).toBe('vertical')
  await expectNoAxeViolations(screen.container)
})

test('SbSkeleton hides from assistive tech and SbAspectRatio keeps its ratio', async () => {
  const Harness = defineComponent({
    setup: () => () =>
      h('div', { style: 'width:200px' }, [
        h(SbSkeleton, { shape: 'circle', 'data-testid': 'sk' }),
        h(SbAspectRatio, { ratio: 2, 'data-testid': 'ratio' }, () => h('span', 'wide')),
      ]),
  })
  const screen = await renderWithProvider(Harness)
  expect(screen.getByTestId('sk').element().getAttribute('aria-hidden')).toBe('true')
  const box = screen.getByTestId('ratio').element().getBoundingClientRect()
  expect(Math.round(box.width / box.height)).toBe(2)
  await expectNoAxeViolations(screen.container)
})

test('SbLink adds rel, target and an accessible hint when external and drops href when disabled', async () => {
  const Harness = defineComponent({
    setup: () => () =>
      h('div', [
        h(SbLink, { href: 'https://example.com', external: true }, () => 'Docs'),
        h(SbLink, { href: '/local', variant: 'muted', disabled: true }, () => 'Locked'),
      ]),
  })
  const screen = await renderWithProvider(Harness)
  const external = screen.getByRole('link', { name: /Docs/ }).element()
  expect(external.getAttribute('target')).toBe('_blank')
  expect(external.getAttribute('rel')).toBe('noopener noreferrer')
  expect(external.textContent).toContain('opens in a new tab')
  const locked = screen.getByText('Locked').element()
  expect(locked.hasAttribute('href')).toBe(false)
  expect(locked.getAttribute('aria-disabled')).toBe('true')
  await expectNoAxeViolations(screen.container, { disableRules: ['color-contrast'] })
})
