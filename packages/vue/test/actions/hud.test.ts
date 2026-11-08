import { expect, test } from 'vitest'
import { defineComponent, h } from 'vue'
import { SbHudPanel, SbNeonText, SbStatBar } from '../../src/components/actions'
import { expectNoAxeViolations, renderWithProvider } from '../helpers'

test('SbHudPanel renders its eyebrow header, status dot, actions and body', async () => {
  const Harness = defineComponent({
    setup: () => () =>
      h(
        SbHudPanel,
        {
          title: 'Reactor',
          status: true,
          intent: 'success',
          scanlines: true,
          'data-testid': 'panel',
        },
        {
          default: () => 'Core stable',
          actions: () => h('button', { type: 'button' }, 'Refresh'),
        },
      ),
  })
  const screen = await renderWithProvider(Harness)
  await expect.element(screen.getByRole('heading', { name: 'Reactor' })).toBeVisible()
  await expect.element(screen.getByText('Core stable')).toBeVisible()
  await expect.element(screen.getByRole('button', { name: 'Refresh' })).toBeVisible()
  expect(screen.getByTestId('panel').element().className).toContain('--sb-success')
  await expectNoAxeViolations(screen.container, { disableRules: ['color-contrast'] })
})

test('SbHudPanel works without a header, solid and without brackets', async () => {
  const screen = await renderWithProvider(SbHudPanel, {
    props: { solid: true, brackets: false, 'data-testid': 'panel' },
    slots: { default: 'Plain body' },
  })
  expect(screen.container.querySelector('header')).toBeNull()
  await expect.element(screen.getByText('Plain body')).toBeVisible()
})

test('SbStatBar is a labelled meter with clamped values', async () => {
  const Harness = defineComponent({
    setup: () => () =>
      h('div', [
        h(SbStatBar, { label: 'Shield', value: 72, intent: 'info', glow: true }),
        h(SbStatBar, {
          label: 'Hull',
          value: 140,
          max: 100,
          segments: 5,
          critical: true,
          size: 'lg',
          intent: 'danger',
        }),
      ]),
  })
  const screen = await renderWithProvider(Harness)
  const shield = screen.getByRole('meter', { name: 'Shield' }).element()
  expect(shield.getAttribute('aria-valuenow')).toBe('72')
  expect(shield.getAttribute('aria-valuemin')).toBe('0')
  expect(shield.getAttribute('aria-valuemax')).toBe('100')
  const label = document.getElementById(shield.getAttribute('aria-labelledby') ?? '')
  expect(label?.textContent).toContain('Shield')
  expect(screen.getByRole('meter', { name: 'Hull' }).element().getAttribute('aria-valuenow')).toBe(
    '100',
  )
  await expectNoAxeViolations(screen.container, { disableRules: ['color-contrast'] })
})

test('SbNeonText renders as the requested element', async () => {
  const Harness = defineComponent({
    setup: () => () =>
      h(SbNeonText, { as: 'h2', intent: 'primary', flicker: true }, () => 'ONLINE'),
  })
  const screen = await renderWithProvider(Harness)
  await expect.element(screen.getByRole('heading', { name: 'ONLINE', level: 2 })).toBeVisible()
  const gradient = await renderWithProvider(SbNeonText, {
    props: { gradient: true, glow: 'bloom' },
    slots: { default: 'GRAD' },
  })
  expect(gradient.getByText('GRAD').element().className).toContain('text-bloom')
})
