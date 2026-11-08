import { CalendarDate, Time } from '@internationalized/date'
import { expect, test, vi } from 'vitest'
import { userEvent } from 'vitest/browser'
import {
  SbDateField,
  SbDateRangeField,
  SbTimeField,
  SbTimeRangeField,
} from '../../src/components/datetime'
import { expectNoAxeViolations, renderWithProvider } from '../helpers'

const date = new CalendarDate(2077, 11, 15)

test('date segments increment CalendarDate values', async () => {
  const update = vi.fn()
  const screen = await renderWithProvider(SbDateField, {
    props: { defaultValue: date, 'aria-label': 'Birth date', 'onUpdate:modelValue': update },
  })
  await screen.getByRole('spinbutton', { name: /^day,/ }).click()
  await userEvent.keyboard('{ArrowUp}')
  expect(update).toHaveBeenLastCalledWith(date.add({ days: 1 }))
})

test('date segments accept numeric typing', async () => {
  const update = vi.fn()
  const screen = await renderWithProvider(SbDateField, {
    props: { defaultValue: date, 'aria-label': 'Birth date', 'onUpdate:modelValue': update },
  })
  await screen.getByRole('spinbutton', { name: /^day,/ }).click()
  await userEvent.keyboard('23')
  expect(update).toHaveBeenLastCalledWith(date.set({ day: 23 }))
})

test('time segments increment Time values', async () => {
  const update = vi.fn()
  const screen = await renderWithProvider(SbTimeField, {
    props: {
      defaultValue: new Time(22, 30),
      hourCycle: 24,
      'aria-label': 'Curfew',
      'onUpdate:modelValue': update,
    },
  })
  await screen.getByRole('spinbutton', { name: /^minute,/ }).click()
  await userEvent.keyboard('{ArrowUp}')
  expect(update).toHaveBeenLastCalledWith(new Time(22, 31))
})

test('date range field edits the end independently', async () => {
  const update = vi.fn()
  const screen = await renderWithProvider(SbDateRangeField, {
    props: {
      defaultValue: { start: date, end: date.add({ days: 2 }) },
      'aria-label': 'Event dates',
      'onUpdate:modelValue': update,
    },
  })
  await screen.getByRole('spinbutton', { name: /^day,/ }).nth(1).click()
  await userEvent.keyboard('{ArrowUp}')
  expect(update).toHaveBeenLastCalledWith({ start: date, end: date.add({ days: 3 }) })
})

test('time range field edits the end independently', async () => {
  const update = vi.fn()
  const screen = await renderWithProvider(SbTimeRangeField, {
    props: {
      defaultValue: { start: new Time(20), end: new Time(23) },
      hourCycle: 24,
      'aria-label': 'Curfew range',
      'onUpdate:modelValue': update,
    },
  })
  await screen
    .getByRole('spinbutton', { name: /^hour,/ })
    .nth(1)
    .click()
  await userEvent.keyboard('{ArrowDown}')
  expect(update).toHaveBeenLastCalledWith({ start: new Time(20), end: new Time(22) })
})

test.each(['sm', 'md', 'lg'] as const)('date field %s uses the input height', async (size) => {
  const screen = await renderWithProvider(SbDateField, {
    props: { size, defaultValue: date, 'aria-label': 'Birth date' },
  })
  const group = screen.container.querySelector('[role="group"]')
  expect(group?.getBoundingClientRect().height).toBe({ sm: 32, md: 40, lg: 48 }[size])
})

test('invalid fields expose aria-invalid', async () => {
  const screen = await renderWithProvider(SbDateField, {
    props: { invalid: true, defaultValue: date, 'aria-label': 'Birth date' },
  })
  await expect.element(screen.getByRole('group')).toHaveAttribute('aria-invalid', 'true')
})

test('disabled field segments cannot be edited', async () => {
  const update = vi.fn()
  const screen = await renderWithProvider(SbDateField, {
    props: {
      disabled: true,
      defaultValue: date,
      'aria-label': 'Birth date',
      'onUpdate:modelValue': update,
    },
  })
  await expect.element(screen.getByRole('group')).toHaveAttribute('data-disabled')
  expect(screen.container.querySelector('[contenteditable="true"]')).toBeNull()
  expect(update).not.toHaveBeenCalled()
})

test('date field renders French day before month', async () => {
  const screen = await renderWithProvider(SbDateField, {
    props: { defaultValue: date, 'aria-label': 'Naissance' },
    provider: { locale: 'fr-FR' },
  })
  expect(
    [...screen.container.querySelectorAll('[role="spinbutton"]')].map((el) =>
      el.getAttribute('data-reka-date-field-segment'),
    ),
  ).toEqual(['day', 'month', 'year'])
})

test('segmented date field is accessible', async () => {
  const screen = await renderWithProvider(SbDateField, {
    props: { defaultValue: date, 'aria-label': 'Birth date' },
  })
  await expectNoAxeViolations(screen.container)
})

test('segments meet the 24px pointer target size', async () => {
  const screen = await renderWithProvider(SbDateField, {
    props: { size: 'sm', defaultValue: date, 'aria-label': 'Birth date' },
  })
  for (const segment of screen.container.querySelectorAll('[role="spinbutton"]')) {
    const rect = segment.getBoundingClientRect()
    expect(rect.width).toBeGreaterThanOrEqual(24)
    expect(rect.height).toBeGreaterThanOrEqual(24)
  }
})

test('time fields are accessible', async () => {
  const screen = await renderWithProvider(SbTimeRangeField, {
    props: {
      defaultValue: { start: new Time(20), end: new Time(23) },
      hourCycle: 24,
      'aria-label': 'Curfew range',
    },
  })
  await expectNoAxeViolations(screen.container)
})
